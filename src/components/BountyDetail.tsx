import { motion } from "framer-motion";

export interface BountyData {
  id: string;
  title: string;
  description: string;
  requirements: string;
  prizeAmount: number;
  prizeDescription?: string;
  difficulty: "easy" | "medium" | "hard";
  status: "open" | "closed" | "completed";
  deadlineAt?: number;
  currentTeams: number;
  maxTeams?: number;
  sponsor: {
    id: string;
    name: string;
    logoUrl?: string;
    websiteUrl?: string;
    description?: string;
  };
  hackathon?: {
    id: string;
    name: string;
  };
  submissions?: {
    id: string;
    project: {
      id: string;
      title: string;
      coverUrl?: string;
      stage: string;
    };
    status: string;
    score?: number;
    submittedAt: number;
  }[];
}

interface BountyDetailProps {
  bounty: BountyData;
  onClose: () => void;
  onProjectClick?: (projectId: string) => void;
  onSubmit?: () => void;
}

export default function BountyDetail({
  bounty,
  onClose,
  onProjectClick,
  onSubmit,
}: BountyDetailProps) {
  const difficultyColors: Record<string, string> = {
    easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    hard: "bg-rose-100 text-rose-700 border-rose-200",
  };

  const difficultyLabels: Record<string, string> = {
    easy: "🟢 简单",
    medium: "🟡 中等",
    hard: "🔴 困难",
  };

  const statusColors: Record<string, string> = {
    open: "bg-emerald-500 text-white",
    closed: "bg-zinc-400 text-white",
    completed: "bg-blue-500 text-white",
  };

  const statusLabels: Record<string, string> = {
    open: "🎯 进行中",
    closed: "已关闭",
    completed: "✅ 已完成",
  };

  const formatDeadline = (ts?: number) => {
    if (!ts) return "无截止日期";
    const d = new Date(ts);
    const now = new Date();
    const diff = d.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return "已截止";
    if (days === 0) return "今天截止";
    if (days === 1) return "明天截止";
    return `${days}天后截止`;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col bg-white"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
    >
      <header
        className="flex items-center justify-between border-b border-zinc-200 bg-white/95 px-4 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
      >
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-zinc-900">悬赏令详情</h1>
        <div className="w-9" />
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-rose-500 to-orange-500 px-4 py-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            {bounty.sponsor.logoUrl ? (
              <img src={bounty.sponsor.logoUrl} alt={bounty.sponsor.name} className="h-12 w-12 rounded-xl bg-white object-contain p-1.5" />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-lg font-bold">
                {bounty.sponsor.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="text-sm text-white/80">发起企业</p>
              <h3 className="font-semibold">{bounty.sponsor.name}</h3>
            </div>
          </div>
          <h2 className="text-xl font-bold">{bounty.title}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${difficultyColors[bounty.difficulty]}`}>
              {difficultyLabels[bounty.difficulty]}
            </span>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[bounty.status]}`}>
              {statusLabels[bounty.status]}
            </span>
            {bounty.hackathon && (
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                📍 {bounty.hackathon.name}
              </span>
            )}
          </div>
        </div>

        {/* Prize Card */}
        <div className="mx-4 -mt-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-amber-600">🏆 悬赏金额</p>
              <p className="text-2xl font-bold text-amber-700">¥{bounty.prizeAmount.toLocaleString()}</p>
              {bounty.prizeDescription && (
                <p className="mt-1 text-xs text-amber-600">{bounty.prizeDescription}</p>
              )}
            </div>
            <div className="text-right">
              <p className="text-xs text-amber-600">⏰ {formatDeadline(bounty.deadlineAt)}</p>
              <p className="text-sm font-medium text-amber-700">
                {bounty.currentTeams}{bounty.maxTeams ? `/${bounty.maxTeams}` : ""} 队伍
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-5 space-y-6">
          {/* Description */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-zinc-900">📋 任务描述</h3>
            <p className="text-sm leading-relaxed text-zinc-600">{bounty.description}</p>
          </section>

          {/* Requirements */}
          {bounty.requirements && (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-zinc-900">✅ 提交要求</h3>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-600">{bounty.requirements}</p>
              </div>
            </section>
          )}

          {/* Sponsor Info */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-zinc-900">🏢 关于企业</h3>
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex items-center gap-3">
                {bounty.sponsor.logoUrl ? (
                  <img src={bounty.sponsor.logoUrl} alt={bounty.sponsor.name} className="h-14 w-14 rounded-xl border border-zinc-100 object-contain p-2" />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-rose-100 text-xl font-bold text-rose-600">
                    {bounty.sponsor.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-zinc-900">{bounty.sponsor.name}</h4>
                  {bounty.sponsor.websiteUrl && (
                    <a href={bounty.sponsor.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-rose-600 hover:underline">
                      访问官网 →
                    </a>
                  )}
                </div>
              </div>
              {bounty.sponsor.description && (
                <p className="mt-3 text-sm text-zinc-500">{bounty.sponsor.description}</p>
              )}
            </div>
          </section>

          {/* Submissions */}
          {bounty.submissions && bounty.submissions.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-zinc-900">📦 已提交项目 ({bounty.submissions.length})</h3>
              <div className="space-y-2">
                {bounty.submissions.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => onProjectClick?.(sub.project.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 text-left transition active:bg-zinc-50"
                  >
                    {sub.project.coverUrl ? (
                      <img src={sub.project.coverUrl} alt={sub.project.title} className="h-12 w-12 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-100 text-lg">
                        📱
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-zinc-900 truncate">{sub.project.title}</h4>
                      <p className="text-xs text-zinc-500">{sub.project.stage}</p>
                    </div>
                    {sub.score !== undefined && (
                      <div className="text-right">
                        <p className="text-lg font-bold text-rose-600">{sub.score}</p>
                        <p className="text-[10px] text-zinc-400">评分</p>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Submit Button */}
      {bounty.status === "open" && (
        <div
          className="border-t border-zinc-200 bg-white px-4 py-3"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
        >
          <button
            onClick={onSubmit}
            className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 py-3.5 text-center font-semibold text-white shadow-lg transition active:scale-[0.98]"
          >
            🎯 提交我的项目
          </button>
        </div>
      )}
    </motion.div>
  );
}
