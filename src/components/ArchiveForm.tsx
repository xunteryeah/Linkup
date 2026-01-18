import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FailureReason {
  id: string;
  label: string;
  icon: string;
}

interface AssetType {
  type: string;
  label: string;
  icon: string;
}

interface Track {
  id: string;
  label: string;
}

interface Asset {
  type: string;
  label: string;
  description: string;
}

interface ArchiveFormData {
  project_name: string;
  track: string;
  hackathon_origin: string;
  survival_days: number;
  highest_achievement: string;
  failure_reasons: string[];
  fatal_problem: string;
  if_restart: string;
  advice_for_successors: string;
  assets: Asset[];
  allow_inherit: boolean;
  inherit_conditions: string;
}

interface ArchiveFormProps {
  onBack: () => void;
  onSubmit: (data: ArchiveFormData) => void;
  failureReasons: FailureReason[];
  assetTypes: AssetType[];
  tracks: Track[];
}

export default function ArchiveForm({
  onBack,
  onSubmit,
  failureReasons,
  assetTypes,
  tracks,
}: ArchiveFormProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState<ArchiveFormData>({
    project_name: "",
    track: "",
    hackathon_origin: "",
    survival_days: 0,
    highest_achievement: "",
    failure_reasons: [],
    fatal_problem: "",
    if_restart: "",
    advice_for_successors: "",
    assets: [],
    allow_inherit: true,
    inherit_conditions: "",
  });

  const [newAsset, setNewAsset] = useState({ type: "", description: "" });

  const toggleReason = (reasonId: string) => {
    setFormData((prev) => ({
      ...prev,
      failure_reasons: prev.failure_reasons.includes(reasonId)
        ? prev.failure_reasons.filter((r) => r !== reasonId)
        : [...prev.failure_reasons, reasonId],
    }));
  };

  const addAsset = () => {
    if (newAsset.type && newAsset.description) {
      const assetLabel = assetTypes.find((a) => a.type === newAsset.type)?.label || newAsset.type;
      setFormData((prev) => ({
        ...prev,
        assets: [...prev.assets, { ...newAsset, label: assetLabel }],
      }));
      setNewAsset({ type: "", description: "" });
    }
  };

  const removeAsset = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      assets: prev.assets.filter((_, i) => i !== index),
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.project_name && formData.track && formData.hackathon_origin;
      case 2:
        return formData.failure_reasons.length > 0 && formData.fatal_problem;
      case 3:
        return formData.if_restart && formData.advice_for_successors;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const getAssetIcon = (type: string) => {
    return assetTypes.find((a) => a.type === type)?.icon || "📦";
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-zinc-900 to-zinc-950">
      {/* Header */}
      <div className="shrink-0 px-4 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:bg-zinc-700"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white">归档项目</h1>
            <p className="text-xs text-zinc-500">步骤 {step}/{totalSteps}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 flex gap-2">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              className={`h-1 flex-1 rounded-full transition-colors ${
                idx < step ? "bg-amber-500" : "bg-zinc-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        <AnimatePresence mode="wait">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-4xl">📋</span>
                <h2 className="text-lg font-semibold text-white mt-2">基础信息</h2>
                <p className="text-sm text-zinc-500">先介绍一下这个项目</p>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">项目名称 *</label>
                <input
                  type="text"
                  value={formData.project_name}
                  onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
                  placeholder="输入项目名称"
                  className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">所属赛道 *</label>
                <div className="flex flex-wrap gap-2">
                  {tracks.map((track) => (
                    <button
                      key={track.id}
                      onClick={() => setFormData({ ...formData, track: track.id })}
                      className={`rounded-full px-4 py-2 text-sm transition-all ${
                        formData.track === track.id
                          ? "bg-amber-500 text-white"
                          : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                      }`}
                    >
                      {track.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">诞生于哪场黑客松 *</label>
                <input
                  type="text"
                  value={formData.hackathon_origin}
                  onChange={(e) => setFormData({ ...formData, hackathon_origin: e.target.value })}
                  placeholder="例如：ETH Beijing 2024"
                  className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">存活天数</label>
                  <input
                    type="number"
                    value={formData.survival_days || ""}
                    onChange={(e) => setFormData({ ...formData, survival_days: Number(e.target.value) })}
                    placeholder="90"
                    className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">最高成就</label>
                  <input
                    type="text"
                    value={formData.highest_achievement}
                    onChange={(e) => setFormData({ ...formData, highest_achievement: e.target.value })}
                    placeholder="获奖/用户数等"
                    className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Failure Analysis */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-4xl">💔</span>
                <h2 className="text-lg font-semibold text-white mt-2">失败分析</h2>
                <p className="text-sm text-zinc-500">诚实地复盘，帮助后来者避坑</p>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-3">失败原因 * (可多选)</label>
                <div className="grid grid-cols-2 gap-2">
                  {failureReasons.map((reason) => (
                    <button
                      key={reason.id}
                      onClick={() => toggleReason(reason.id)}
                      className={`flex items-center gap-2 rounded-xl p-3 text-left text-sm transition-all ${
                        formData.failure_reasons.includes(reason.id)
                          ? "bg-red-500/20 text-red-300 border border-red-500/50"
                          : "bg-zinc-800 text-zinc-400 border border-zinc-700 hover:bg-zinc-700"
                      }`}
                    >
                      <span>{reason.icon}</span>
                      <span className="truncate">{reason.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">最致命的问题是什么？ *</label>
                <textarea
                  value={formData.fatal_problem}
                  onChange={(e) => setFormData({ ...formData, fatal_problem: e.target.value })}
                  placeholder="详细描述导致项目失败的根本原因..."
                  className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none resize-none"
                  rows={5}
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Lessons Learned */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-4xl">💡</span>
                <h2 className="text-lg font-semibold text-white mt-2">经验教训</h2>
                <p className="text-sm text-zinc-500">你的失败经验是最宝贵的财富</p>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">如果重来，会怎么做？ *</label>
                <textarea
                  value={formData.if_restart}
                  onChange={(e) => setFormData({ ...formData, if_restart: e.target.value })}
                  placeholder="回顾整个过程，如果能重来你会做出什么不同的决定..."
                  className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none resize-none"
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">给后来者的忠告 *</label>
                <textarea
                  value={formData.advice_for_successors}
                  onChange={(e) => setFormData({ ...formData, advice_for_successors: e.target.value })}
                  placeholder="对于想做类似项目的人，你有什么建议..."
                  className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none resize-none"
                  rows={5}
                />
              </div>
            </motion.div>
          )}

          {/* Step 4: Inheritable Assets */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-4xl">📦</span>
                <h2 className="text-lg font-semibold text-white mt-2">可继承资产</h2>
                <p className="text-sm text-zinc-500">让你的工作成果继续发光</p>
              </div>

              <div className="rounded-xl bg-zinc-800 p-4 border border-zinc-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-zinc-300">允许项目被继承</span>
                  <button
                    onClick={() => setFormData({ ...formData, allow_inherit: !formData.allow_inherit })}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      formData.allow_inherit ? "bg-amber-500" : "bg-zinc-600"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                        formData.allow_inherit ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {formData.allow_inherit && (
                <>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">添加可继承资产</label>
                    <div className="flex gap-2 mb-3">
                      <select
                        value={newAsset.type}
                        onChange={(e) => setNewAsset({ ...newAsset, type: e.target.value })}
                        className="flex-1 rounded-xl bg-zinc-800 p-3 text-white border border-zinc-700 focus:border-amber-500 focus:outline-none"
                      >
                        <option value="">选择资产类型</option>
                        {assetTypes.map((asset) => (
                          <option key={asset.type} value={asset.type}>
                            {asset.icon} {asset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newAsset.description}
                        onChange={(e) => setNewAsset({ ...newAsset, description: e.target.value })}
                        placeholder="描述这个资产..."
                        className="flex-1 rounded-xl bg-zinc-800 p-3 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none"
                      />
                      <button
                        onClick={addAsset}
                        disabled={!newAsset.type || !newAsset.description}
                        className="rounded-xl bg-amber-500 px-4 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        添加
                      </button>
                    </div>
                  </div>

                  {/* Added Assets */}
                  {formData.assets.length > 0 && (
                    <div className="space-y-2">
                      {formData.assets.map((asset, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 rounded-xl bg-zinc-800 p-3 border border-zinc-700"
                        >
                          <span className="text-xl">{getAssetIcon(asset.type)}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-white">{asset.label}</div>
                            <div className="text-xs text-zinc-400">{asset.description}</div>
                          </div>
                          <button
                            onClick={() => removeAsset(idx)}
                            className="text-zinc-500 hover:text-red-400"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">继承条件说明</label>
                    <textarea
                      value={formData.inherit_conditions}
                      onChange={(e) => setFormData({ ...formData, inherit_conditions: e.target.value })}
                      placeholder="对继承者有什么期望或要求..."
                      className="w-full rounded-xl bg-zinc-800 p-4 text-white placeholder-zinc-500 border border-zinc-700 focus:border-amber-500 focus:outline-none resize-none"
                      rows={3}
                    />
                  </div>
                </>
              )}

              {/* Influence Reward Preview */}
              <div className="rounded-xl bg-gradient-to-br from-amber-900/30 to-zinc-900 p-4 border border-amber-700/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-amber-400">+100 影响力</div>
                    <div className="text-sm text-zinc-400">完成项目归档奖励</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-900 via-zinc-900 to-transparent pt-8 pb-6 px-4">
        <div className="flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 rounded-full bg-zinc-800 py-3 text-sm font-medium text-zinc-300"
            >
              上一步
            </button>
          )}
          {step < totalSteps ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="flex-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-medium text-white shadow-lg shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一步
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-medium text-white shadow-lg shadow-orange-500/25"
            >
              完成归档
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
