import { motion } from "framer-motion";

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  hackathonTier: "platinum" | "gold" | "silver" | "bronze";
  sponsorAmount?: number; // Sponsorship amount in CNY
}

// Compute/AI sponsors that provide computational resources
export interface ComputeSponsor {
  id: string;
  name: string;
  logoUrl: string; // Logo URL for circular display
  icon?: string;
  color?: string;
  bgColor?: string;
  borderColor?: string;
  resourceValue?: string; // e.g. "10万API调用" or "$5000算力"
}

// Venue/场地赞助商
export interface VenueSponsor {
  id: string;
  name: string;
  icon: string;
  venue: string;
  capacity?: number;
  amenities?: string[];
}

// Prize/奖品赞助商
export interface PrizeSponsor {
  id: string;
  name: string;
  icon: string;
  prizes: string[];
  totalValue?: number;
}

// Media/媒体赞助商
export interface MediaSponsor {
  id: string;
  name: string;
  icon: string;
  platform: string;
  coverage?: string;
}

// Tool/工具赞助商
export interface ToolSponsor {
  id: string;
  name: string;
  icon: string;
  toolType: string;
  benefit: string;
}

export interface Bounty {
  id: string;
  title: string;
  description: string;
  prizeAmount: number;
  difficulty: "easy" | "medium" | "hard";
  status: "open" | "closed" | "completed";
  currentTeams: number;
  maxTeams?: number;
  sponsor: {
    id: string;
    name: string;
    logoUrl: string;
  };
}

export interface HackathonData {
  id: string;
  name: string;
  date: string;
  location: string;
  venue?: string;  // Full venue address for platform exposure
  participants: {
    id: string;
    name: string;
    avatar: string;
    role: string;
  }[];
  projects: {
    id: string;
    name: string;
    desc: string;
    stage: string;
  }[];
  sponsors?: Sponsor[];
  bounties?: Bounty[];
  computeSponsors?: ComputeSponsor[];
  venueSponsors?: VenueSponsor[];
  prizeSponsors?: PrizeSponsor[];
  mediaSponsors?: MediaSponsor[];
  toolSponsors?: ToolSponsor[];
}

interface HackathonDetailProps {
  hackathon: HackathonData;
  onClose: () => void;
  onProjectClick?: (projectId: string) => void;
  onUserClick?: (userId: string) => void;
  onBountyClick?: (bountyId: string) => void;
}

export default function HackathonDetail({
  hackathon,
  onClose,
  onProjectClick,
  onUserClick,
  onBountyClick,
}: HackathonDetailProps) {
  const stageColors: Record<string, string> = {
    Idea: "bg-zinc-100 text-zinc-600 border-zinc-200",
    Demo: "bg-amber-100 text-amber-600 border-amber-200",
    已上线: "bg-emerald-100 text-emerald-600 border-emerald-200",
  };

  const tierColors: Record<string, { bg: string; border: string; text: string }> = {
    platinum: { bg: "bg-gradient-to-r from-slate-100 to-slate-200", border: "border-slate-300", text: "text-slate-700" },
    gold: { bg: "bg-gradient-to-r from-amber-50 to-yellow-100", border: "border-amber-300", text: "text-amber-700" },
    silver: { bg: "bg-gradient-to-r from-gray-50 to-gray-100", border: "border-gray-300", text: "text-gray-600" },
    bronze: { bg: "bg-gradient-to-r from-orange-50 to-amber-50", border: "border-orange-200", text: "text-orange-700" },
  };

  const difficultyColors: Record<string, string> = {
    easy: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    hard: "bg-rose-100 text-rose-700",
  };

  const difficultyLabels: Record<string, string> = {
    easy: "简单",
    medium: "中等",
    hard: "困难",
  };

  // Group sponsors by tier
  const sponsorsByTier = (hackathon.sponsors || []).reduce((acc, s) => {
    const tier = s.hackathonTier || "silver";
    if (!acc[tier]) acc[tier] = [];
    acc[tier].push(s);
    return acc;
  }, {} as Record<string, Sponsor[]>);

  const tierOrder = ["platinum", "gold", "silver", "bronze"];
  const tierLabels: Record<string, string> = {
    platinum: "💎 铂金赞助商",
    gold: "🥇 金牌赞助商",
    silver: "🥈 银牌赞助商",
    bronze: "🥉 铜牌赞助商",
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
        <h1 className="text-lg font-semibold text-zinc-900">{hackathon.name}</h1>
        <div className="w-9" />
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-5">
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-4 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500 text-white shadow">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
              <path d="M8 21h8"/><path d="M12 15V3"/>
              <path d="m4.6 9 1.5 1.5"/>
              <path d="m19.4 9-1.5 1.5"/>
              <path d="m8.5 4.5 3.5 3 3.5-3"/>
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-zinc-900">{hackathon.name}</h2>
          <p className="mt-1 text-sm text-zinc-500">{hackathon.date}</p>
          <p className="text-sm text-zinc-500">{hackathon.location}</p>
          {hackathon.venue && (
            <div className="mt-3 rounded-xl bg-rose-50 border border-rose-200 p-3 text-center">
              <div className="flex flex-col items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-rose-500">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <p className="text-xs font-medium text-rose-600">活动地点</p>
                <p className="text-sm text-rose-700">{hackathon.venue}</p>
              </div>
            </div>
          )}
        </div>

        {/* 赞助商展示区 - 简洁版 */}
        {hackathon.computeSponsors && hackathon.computeSponsors.length > 0 && (
          <section className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">赞助商</p>
            {/* 横向滚动的圆形logo栏 */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {hackathon.computeSponsors.map(sponsor => (
                <div
                  key={sponsor.id}
                  className="flex flex-col items-center gap-1.5 shrink-0"
                >
                  <div className="h-14 w-14 rounded-full bg-white border border-zinc-200 shadow-sm overflow-hidden flex items-center justify-center">
                    {sponsor.logoUrl ? (
                      <img
                        src={sponsor.logoUrl}
                        alt={sponsor.name}
                        className="h-full w-full object-cover"
                      />
                    ) : sponsor.icon ? (
                      <span className="text-xl">{sponsor.icon}</span>
                    ) : (
                      <span className="text-xs font-medium text-zinc-600">{sponsor.name.slice(0, 2)}</span>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-500 text-center max-w-[56px] truncate">
                    {sponsor.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 企业悬赏令 */}
        {hackathon.bounties && hackathon.bounties.length > 0 && (
          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs uppercase tracking-widest text-zinc-400">🎯 企业悬赏令 ({hackathon.bounties.length})</p>
            </div>
            <div className="space-y-3">
              {hackathon.bounties.map(bounty => (
                <button
                  key={bounty.id}
                  onClick={() => onBountyClick?.(bounty.id)}
                  className="w-full rounded-xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition active:bg-zinc-50"
                >
                  <div className="flex items-start gap-3">
                    {bounty.sponsor.logoUrl ? (
                      <img src={bounty.sponsor.logoUrl} alt={bounty.sponsor.name} className="h-10 w-10 rounded-lg border border-zinc-100 object-contain p-1" />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-sm font-bold text-rose-600">
                        {bounty.sponsor.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-zinc-900 truncate">{bounty.title}</h4>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${difficultyColors[bounty.difficulty]}`}>
                          {difficultyLabels[bounty.difficulty]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">{bounty.sponsor.name}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-600">{bounty.description}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-rose-600">¥{bounty.prizeAmount.toLocaleString()}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${bounty.status === "open" ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-500"}`}>
                        {bounty.status === "open" ? "进行中" : bounty.status === "completed" ? "已完成" : "已关闭"}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-400">
                      {bounty.currentTeams}{bounty.maxTeams ? `/${bounty.maxTeams}` : ""} 队伍参与
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs uppercase tracking-widest text-zinc-400">参与者 ({hackathon.participants.length})</p>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {hackathon.participants.map((p) => (
              <button
                key={p.id}
                onClick={() => onUserClick?.(p.id)}
                className="flex flex-col items-center gap-1 rounded-xl p-2 transition active:bg-zinc-100"
              >
                <img src={p.avatar} alt={p.name} className="h-12 w-12 rounded-full border-2 border-white object-cover shadow" />
                <span className="line-clamp-1 text-xs font-medium text-zinc-700">{p.name}</span>
                <span className="text-[10px] text-zinc-400">{p.role}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">参与项目 ({hackathon.projects.length})</p>
          <div className="space-y-3">
            {hackathon.projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => onProjectClick?.(proj.id)}
                className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white p-3 text-left shadow-sm transition active:bg-zinc-50"
              >
                <div>
                  <h4 className="font-medium text-zinc-900">{proj.name}</h4>
                  <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">{proj.desc}</p>
                </div>
                <span className={`rounded-full border px-2 py-0.5 text-xs ${stageColors[proj.stage] || stageColors["Idea"]}`}>
                  {proj.stage}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </motion.div>
  );
}
