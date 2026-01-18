import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Asset {
  type: string;
  label: string;
  url?: string;
  description?: string;
}

interface Legacy {
  id: string;
  project_name: string;
  track: string;
  hackathon_origin: string;
  survival_days: number;
  highest_achievement?: string;
  failure_reasons: string[];
  fatal_problem: string;
  if_restart: string;
  advice_for_successors: string;
  assets: Asset[];
  allow_inherit: boolean;
  inherit_conditions?: string;
  helpful_count: number;
  view_count: number;
  team_members: { id: string; name: string; avatar: string; role?: string }[];
  created_at: string;
}

interface LegacyDetailProps {
  legacy: Legacy;
  onBack: () => void;
  onHelpful: () => void;
  isHelpful: boolean;
  getReasonLabel: (id: string) => string;
  getReasonIcon: (id: string) => string;
  getAssetIcon: (type: string) => string;
}

export default function LegacyDetail({
  legacy,
  onBack,
  onHelpful,
  isHelpful,
  getReasonLabel,
  getReasonIcon,
  getAssetIcon,
}: LegacyDetailProps) {
  const [showInheritModal, setShowInheritModal] = useState(false);
  const [inheritForm, setInheritForm] = useState({
    team_info: "",
    inherit_purpose: "",
    improvement_plan: "",
    contact_info: "",
  });

  const handleInheritSubmit = () => {
    console.log("Inherit application:", inheritForm);
    setShowInheritModal(false);
    // Show success toast
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="shrink-0 px-4 pt-12 pb-4 bg-white/80 backdrop-blur-sm border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span>💀</span>
              {legacy.project_name}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Project Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 mb-4 mt-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500">{legacy.hackathon_origin}</span>
            {legacy.highest_achievement && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700 font-medium">
                🏆 {legacy.highest_achievement}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <div className="text-2xl font-bold text-slate-800">{legacy.survival_days}</div>
              <div className="text-xs text-slate-500">存活天数</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <div className="text-2xl font-bold text-slate-800">{legacy.view_count.toLocaleString()}</div>
              <div className="text-xs text-slate-500">被查看</div>
            </div>
          </div>

          {/* Team Members */}
          <div className="mt-4">
            <h4 className="text-sm font-medium text-slate-700 mb-2">原团队成员</h4>
            <div className="flex flex-wrap gap-2">
              {legacy.team_members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2 rounded-full bg-slate-100 pl-1 pr-3 py-1"
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm text-slate-700">{member.name}</span>
                  {member.role && (
                    <span className="text-xs text-slate-500">· {member.role}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Failure Reasons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-gradient-to-br from-red-50 to-white border border-red-200 p-4 mb-4"
        >
          <h3 className="text-sm font-medium text-red-600 mb-3 flex items-center gap-2">
            <span>❌</span> 失败原因
          </h3>
          <div className="flex flex-wrap gap-2">
            {legacy.failure_reasons.map((reason) => (
              <span
                key={reason}
                className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1.5 text-sm text-red-700"
              >
                <span>{getReasonIcon(reason)}</span>
                {getReasonLabel(reason)}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Fatal Problem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 mb-4"
        >
          <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <span>💔</span> 最致命的问题
          </h3>
          <p className="text-slate-600 leading-relaxed">{legacy.fatal_problem}</p>
        </motion.div>

        {/* If Restart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-200 p-4 mb-4"
        >
          <h3 className="text-sm font-medium text-blue-600 mb-3 flex items-center gap-2">
            <span>🔄</span> 如果重来会怎么做
          </h3>
          <p className="text-slate-600 leading-relaxed">{legacy.if_restart}</p>
        </motion.div>

        {/* Advice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200 p-4 mb-4"
        >
          <h3 className="text-sm font-medium text-amber-600 mb-3 flex items-center gap-2">
            <span>💡</span> 给后来者的忠告
          </h3>
          <p className="text-slate-600 leading-relaxed">{legacy.advice_for_successors}</p>
        </motion.div>

        {/* Inheritable Assets */}
        {legacy.assets.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 p-4 mb-4"
          >
            <h3 className="text-sm font-medium text-emerald-600 mb-3 flex items-center gap-2">
              <span>📦</span> 可继承资产
            </h3>
            <div className="space-y-2">
              {legacy.assets.map((asset, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-white border border-slate-100 p-3"
                >
                  <span className="text-xl">{getAssetIcon(asset.type)}</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-800">{asset.label}</div>
                    {asset.description && (
                      <div className="text-xs text-slate-500 mt-0.5">{asset.description}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {legacy.inherit_conditions && (
              <div className="mt-3 rounded-xl bg-white border border-slate-100 p-3">
                <div className="text-xs text-slate-500 mb-1">继承条件</div>
                <p className="text-sm text-slate-700">{legacy.inherit_conditions}</p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Bottom Actions - positioned above the tab bar */}
      <div className="sticky bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-6 pb-4 px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onHelpful}
            className={`flex-1 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-all ${
              isHelpful
                ? "bg-emerald-100 text-emerald-600"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <span>💡</span>
            <span>有帮助</span>
            <span>{legacy.helpful_count + (isHelpful ? 1 : 0)}</span>
          </button>
          {legacy.allow_inherit && (
            <button
              onClick={() => setShowInheritModal(true)}
              className="flex-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-medium text-white shadow-lg shadow-orange-500/25"
            >
              申请继承
            </button>
          )}
        </div>
      </div>

      {/* Inherit Application Modal */}
      <AnimatePresence>
        {showInheritModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setShowInheritModal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl bg-white p-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">申请继承</h2>
                <button
                  onClick={() => setShowInheritModal(false)}
                  className="rounded-full bg-slate-100 p-2 text-slate-500"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">团队介绍 *</label>
                  <textarea
                    value={inheritForm.team_info}
                    onChange={(e) => setInheritForm({ ...inheritForm, team_info: e.target.value })}
                    placeholder="介绍一下你和你的团队..."
                    className="w-full rounded-xl bg-slate-50 p-3 text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-amber-500 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">继承目的 *</label>
                  <textarea
                    value={inheritForm.inherit_purpose}
                    onChange={(e) => setInheritForm({ ...inheritForm, inherit_purpose: e.target.value })}
                    placeholder="为什么想继承这个项目？"
                    className="w-full rounded-xl bg-slate-50 p-3 text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-amber-500 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">改进计划 *</label>
                  <textarea
                    value={inheritForm.improvement_plan}
                    onChange={(e) => setInheritForm({ ...inheritForm, improvement_plan: e.target.value })}
                    placeholder="打算如何改进这个项目？"
                    className="w-full rounded-xl bg-slate-50 p-3 text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-amber-500 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">联系方式 *</label>
                  <input
                    type="text"
                    value={inheritForm.contact_info}
                    onChange={(e) => setInheritForm({ ...inheritForm, contact_info: e.target.value })}
                    placeholder="微信/Telegram/邮箱..."
                    className="w-full rounded-xl bg-slate-50 p-3 text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <button
                  onClick={handleInheritSubmit}
                  disabled={
                    !inheritForm.team_info ||
                    !inheritForm.inherit_purpose ||
                    !inheritForm.improvement_plan ||
                    !inheritForm.contact_info
                  }
                  className="w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-medium text-white shadow-lg shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  提交申请
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
