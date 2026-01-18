import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DemandDetail, { DemandData } from "../components/DemandDetail";
import ComplaintDetail, { ComplaintData } from "../components/ComplaintDetail";

interface Demand {
  id: string;
  title: string;
  description: string;
  category: "feature" | "tool" | "integration" | "other";
  status: "open" | "building" | "solved";
  upvotes: number;
  downvotes: number;
  userVote?: "up" | "down" | null;
  prizeAmount?: number;
  coverImage?: string; // Cover image for visual card
  author: {
    id: string;
    name: string;
    avatar?: string;
    isCompany?: boolean;
  };
  hackathon?: {
    id: string;
    name: string;
  };
  buildingProjects?: {
    id: string;
    title: string;
    coverUrl?: string;
  }[];
  solvedBy?: {
    id: string;
    title: string;
    coverUrl?: string;
  };
  createdAt: number;
  commentCount: number;
}

// Mock data with cover images
const mockDemands: Demand[] = [
  {
    id: "d1",
    title: "AI帮我写破冰话术",
    description: "在黑客松认识新朋友时，AI根据双方背景和共同项目经历，自动生成个性化的开场白建议。",
    category: "feature",
    status: "solved",
    upvotes: 156,
    downvotes: 8,
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    author: { id: "u1", name: "小明", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=ming" },
    hackathon: { id: "h1", name: "AI创新黑客松 2026" },
    solvedBy: { id: "p1", title: "Bomchill智能破冰", coverUrl: "" },
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
    commentCount: 23,
  },
  {
    id: "d2",
    title: "实时协作白板工具",
    description: "头脑风暴时需要一个支持多人实时协作的白板，能画图、贴便签、投票，最好还能AI生成思维导图。",
    category: "tool",
    status: "building",
    upvotes: 89,
    downvotes: 3,
    prizeAmount: 25000,
    coverImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=300&fit=crop",
    author: { id: "u2", name: "腾讯", avatar: "https://upload.wikimedia.org/wikipedia/commons/0/07/Tencent_Logo.svg", isCompany: true },
    buildingProjects: [
      { id: "p2", title: "TeamBoard Pro", coverUrl: "" },
      { id: "p3", title: "CollabCanvas", coverUrl: "" },
    ],
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
    commentCount: 45,
  },
  {
    id: "d3",
    title: "碳足迹追踪小程序",
    description: "想要一个记录日常碳排放的工具，涵盖交通、饮食、购物等场景，最好有社交排行榜激励减碳。",
    category: "feature",
    status: "building",
    upvotes: 67,
    downvotes: 12,
    prizeAmount: 20000,
    author: { id: "u3", name: "蚂蚁集团", isCompany: true },
    hackathon: { id: "h2", name: "绿色科技Hackathon" },
    buildingProjects: [
      { id: "p4", title: "GreenTrace", coverUrl: "" },
    ],
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    commentCount: 18,
  },
  {
    id: "d4",
    title: "智能合约一键审计",
    description: "Web3开发时需要快速检测Solidity合约的安全漏洞，希望有个简单的工具能一键分析并给出修复建议。",
    category: "tool",
    status: "open",
    upvotes: 234,
    downvotes: 5,
    prizeAmount: 80000,
    coverImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
    author: { id: "u4", name: "币安", avatar: "https://upload.wikimedia.org/wikipedia/commons/1/12/Binance_logo.svg", isCompany: true },
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
    commentCount: 67,
  },
  {
    id: "d5",
    title: "黑客松组队匹配",
    description: "希望有个功能根据技能标签和项目方向，自动推荐最合适的队友，类似交友App的匹配机制。",
    category: "feature",
    status: "open",
    upvotes: 178,
    downvotes: 15,
    coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    author: { id: "u5", name: "创客小王", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=wang" },
    hackathon: { id: "h1", name: "AI创新黑客松 2026" },
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    commentCount: 34,
  },
  {
    id: "d6",
    title: "Demo演示录屏工具",
    description: "路演时需要录制高质量的产品演示视频，希望有工具能自动添加鼠标高亮、点击动效、字幕等。",
    category: "tool",
    status: "open",
    upvotes: 92,
    downvotes: 7,
    author: { id: "u6", name: "阿里云", avatar: "https://upload.wikimedia.org/wikipedia/commons/4/40/Alibaba-cloud-logo-grey-2-01.png", isCompany: true },
    prizeAmount: 30000,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
    commentCount: 28,
  },
  {
    id: "d7",
    title: "API集成市场",
    description: "做项目时总要找各种第三方API，希望有个聚合平台能快速搜索、对比、一键集成常用API。",
    category: "integration",
    status: "open",
    upvotes: 145,
    downvotes: 11,
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
    author: { id: "u7", name: "程序员小李", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=li" },
    createdAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
    commentCount: 41,
  },
];

type FilterStatus = "all" | "open" | "building" | "solved";
type SortBy = "hot" | "new" | "prize";
type PageTab = "demands" | "complaints";

// Complaint data type
interface Complaint {
  id: string;
  content: string;
  painPoints: string[];
  category: string;
  bgColor: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  upvotes: number;
  userVoted?: boolean;
  commentCount: number;
  createdAt: number;
}

// Mock complaints data (小红书风格纯文字抱怨)
const mockComplaints: Complaint[] = [
  {
    id: "c1",
    content: "每次参加黑客松都要重新组队，明明上次合作很愉快的队友根本联系不上…",
    painPoints: ["队友失联", "重复组队", "没有平台连接"],
    category: "组队难",
    bgColor: "bg-gradient-to-br from-rose-500 to-pink-600",
    author: { id: "u1", name: "创客小王", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=wang" },
    upvotes: 234,
    commentCount: 56,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: "c2",
    content: "路演的时候电脑死机了…Demo视频没录下来，评委只能看我手忩脚乱重启电脑",
    painPoints: ["设备故障", "没有备份", "演示翻车"],
    category: "路演翻车",
    bgColor: "bg-gradient-to-br from-violet-500 to-purple-600",
    author: { id: "u2", name: "深夜程序员", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=coder" },
    upvotes: 189,
    commentCount: 42,
    createdAt: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: "c3",
    content: "为什么黑客松的WiFi永远连不上！我的项目需要联网调API啊嗨嗨嗨",
    painPoints: ["网络差", "无法调试", "影响开发"],
    category: "环境坑",
    bgColor: "bg-gradient-to-br from-blue-500 to-cyan-600",
    author: { id: "u3", name: "前端小姐", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=frontend" },
    upvotes: 312,
    commentCount: 78,
    createdAt: Date.now() - 8 * 60 * 60 * 1000,
  },
  {
    id: "c4",
    content: "黑客松结束后项目就死了，辛辛苦苦做癈24小时，然后就没然后了…",
    painPoints: ["项目烂尾", "没有跟进", "缺乏动力"],
    category: "项目烂尾",
    bgColor: "bg-gradient-to-br from-amber-500 to-orange-600",
    author: { id: "u4", name: "产品新人", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=pm" },
    upvotes: 456,
    commentCount: 123,
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: "c5",
    content: "每次都要重新配置开发环境…Node版本不对、依赖包冲突、.env文件丢失…",
    painPoints: ["环境配置", "版本冲突", "浪费时间"],
    category: "环境坑",
    bgColor: "bg-gradient-to-br from-emerald-500 to-teal-600",
    author: { id: "u5", name: "后端大佬", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=backend" },
    upvotes: 278,
    commentCount: 89,
    createdAt: Date.now() - 12 * 60 * 60 * 1000,
  },
  {
    id: "c6",
    content: "教学视频看不懂就算了，还倒回不了…不能标记不懂的地方…只能手动截图记笔记",
    painPoints: ["视频学习", "不能标记", "笔记难做"],
    category: "学习痛",
    bgColor: "bg-gradient-to-br from-indigo-500 to-blue-600",
    author: { id: "u6", name: "学生党", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=student" },
    upvotes: 167,
    commentCount: 34,
    createdAt: Date.now() - 3 * 60 * 60 * 1000,
  },
];

export default function BountiesPage() {
  const [pageTab, setPageTab] = useState<PageTab>("demands");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [sortBy, setSortBy] = useState<SortBy>("hot");
  const [demands, setDemands] = useState<Demand[]>(mockDemands);
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [selectedDemand, setSelectedDemand] = useState<DemandData | null>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintData | null>(null);

  // Vote handler
  const handleVote = (demandId: string, voteType: "up" | "down") => {
    setDemands(prev => prev.map(d => {
      if (d.id !== demandId) return d;
      
      const currentVote = d.userVote;
      let newUpvotes = d.upvotes;
      let newDownvotes = d.downvotes;
      let newUserVote: "up" | "down" | null = voteType;

      if (currentVote === voteType) {
        newUserVote = null;
        if (voteType === "up") newUpvotes--;
        else newDownvotes--;
      } else {
        if (currentVote === "up") newUpvotes--;
        if (currentVote === "down") newDownvotes--;
        if (voteType === "up") newUpvotes++;
        else newDownvotes++;
      }

      return { ...d, upvotes: newUpvotes, downvotes: newDownvotes, userVote: newUserVote };
    }));
  };

  // Filter and sort
  const filteredDemands = demands
    .filter(d => {
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "hot") return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes);
      if (sortBy === "new") return b.createdAt - a.createdAt;
      if (sortBy === "prize") return (b.prizeAmount || 0) - (a.prizeAmount || 0);
      return 0;
    });

  const statusLabels: Record<string, string> = {
    open: "🔥 寻求方案",
    building: "🚧 正在建造",
    solved: "✅ 已解决",
  };

  const statusColors: Record<string, string> = {
    open: "bg-amber-500 text-white",
    building: "bg-blue-500 text-white",
    solved: "bg-emerald-500 text-white",
  };

  const formatTimeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "刚刚";
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;
    return `${Math.floor(days / 7)}w`;
  };

  const openDemandDetail = (demand: Demand) => {
    setSelectedDemand({
      ...demand,
      onVote: (type) => handleVote(demand.id, type),
    });
  };

  // Stats
  const openCount = demands.filter(d => d.status === "open").length;
  const buildingCount = demands.filter(d => d.status === "building").length;
  const totalPrize = demands.filter(d => d.prizeAmount).reduce((sum, d) => sum + (d.prizeAmount || 0), 0);

  // Split demands into two columns for masonry layout
  const leftColumn: Demand[] = [];
  const rightColumn: Demand[] = [];
  filteredDemands.forEach((demand, idx) => {
    if (idx % 2 === 0) leftColumn.push(demand);
    else rightColumn.push(demand);
  });

  // Complaint vote handler
  const handleComplaintVote = (complaintId: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id !== complaintId) return c;
      if (c.userVoted) {
        return { ...c, upvotes: c.upvotes - 1, userVoted: false };
      }
      return { ...c, upvotes: c.upvotes + 1, userVoted: true };
    }));
    // Also update selected complaint if open
    if (selectedComplaint && selectedComplaint.id === complaintId) {
      setSelectedComplaint(prev => {
        if (!prev) return null;
        if (prev.userVoted) {
          return { ...prev, upvotes: prev.upvotes - 1, userVoted: false };
        }
        return { ...prev, upvotes: prev.upvotes + 1, userVoted: true };
      });
    }
  };

  const openComplaintDetail = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
  };

  // Sorted complaints
  const sortedComplaints = [...complaints].sort((a, b) => b.upvotes - a.upvotes);

  return (
    <div className="flex h-full flex-col bg-zinc-100">
      <header
        className="border-b border-zinc-200 bg-white/95 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)" }}
      >
        {/* Tab Switch */}
        <div className="flex px-4 pb-2">
          <button
            onClick={() => setPageTab("demands")}
            className={`flex-1 py-2 text-center text-sm font-semibold transition ${
              pageTab === "demands"
                ? "text-zinc-900 border-b-2 border-zinc-900"
                : "text-zinc-400"
            }`}
          >
            💡 需求广场
          </button>
          <button
            onClick={() => setPageTab("complaints")}
            className={`flex-1 py-2 text-center text-sm font-semibold transition ${
              pageTab === "complaints"
                ? "text-zinc-900 border-b-2 border-zinc-900"
                : "text-zinc-400"
            }`}
          >
            😤 抱怨广场
          </button>
        </div>

        {/* Stats & Filters for Demands */}
        {pageTab === "demands" && (
          <>
            <div className="flex items-center justify-between px-4 pb-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-700">{openCount} 待解决</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">¥{(totalPrize / 10000).toFixed(0)}万奖金</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 pb-3">
              <div className="flex gap-1 flex-1 overflow-x-auto">
                {(["all", "open", "building", "solved"] as FilterStatus[]).map(status => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                      statusFilter === status
                        ? "bg-zinc-900 text-white"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {status === "all" ? "全部" : statusLabels[status]}
                  </button>
                ))}
              </div>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortBy)}
                className="rounded-lg border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-600"
              >
                <option value="hot">🔥 最热</option>
                <option value="new">🆕 最新</option>
                <option value="prize">💰 悬赏</option>
              </select>
            </div>
          </>
        )}

        {/* Subtitle for Complaints */}
        {pageTab === "complaints" && (
          <div className="px-4 pb-3">
            <p className="text-xs text-zinc-500">说出你的不满，挖掘真实需求 👀</p>
          </div>
        )}
      </header>

      <main className="flex-1 overflow-y-auto">
        {pageTab === "demands" ? (
          /* Demands Tab */
          filteredDemands.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-4xl">🔍</p>
              <p className="mt-2 text-zinc-500">暂无匹配的需求</p>
            </div>
          ) : (
            <div className="flex gap-2 p-2">
              <div className="flex-1 space-y-2">
                {leftColumn.map(demand => (
                  <DemandCard 
                    key={demand.id} 
                    demand={demand} 
                    onVote={handleVote}
                    onClick={() => openDemandDetail(demand)}
                    formatTimeAgo={formatTimeAgo}
                    statusColors={statusColors}
                    statusLabels={statusLabels}
                  />
                ))}
              </div>
              <div className="flex-1 space-y-2">
                {rightColumn.map(demand => (
                  <DemandCard 
                    key={demand.id} 
                    demand={demand} 
                    onVote={handleVote}
                    onClick={() => openDemandDetail(demand)}
                    formatTimeAgo={formatTimeAgo}
                    statusColors={statusColors}
                    statusLabels={statusLabels}
                  />
                ))}
              </div>
            </div>
          )
        ) : (
          /* Complaints Tab - Xiaohongshu style text cards */
          <div className="flex gap-2 p-2">
            <div className="flex-1 space-y-2">
              {sortedComplaints.filter((_, i) => i % 2 === 0).map(complaint => (
                <ComplaintCard
                  key={complaint.id}
                  complaint={complaint}
                  onVote={() => handleComplaintVote(complaint.id)}
                  onClick={() => openComplaintDetail(complaint)}
                  formatTimeAgo={formatTimeAgo}
                />
              ))}
            </div>
            <div className="flex-1 space-y-2">
              {sortedComplaints.filter((_, i) => i % 2 === 1).map(complaint => (
                <ComplaintCard
                  key={complaint.id}
                  complaint={complaint}
                  onVote={() => handleComplaintVote(complaint.id)}
                  onClick={() => openComplaintDetail(complaint)}
                  formatTimeAgo={formatTimeAgo}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <motion.button
        className="fixed bottom-24 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => console.log(pageTab === "demands" ? "Post new demand" : "Post new complaint")}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
          <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
        </svg>
      </motion.button>

      {/* Demand Detail Modal */}
      <AnimatePresence>
        {selectedDemand && (
          <DemandDetail
            demand={selectedDemand}
            onClose={() => setSelectedDemand(null)}
            onVote={(type) => {
              handleVote(selectedDemand.id, type);
              setSelectedDemand(prev => {
                if (!prev) return null;
                const updated = demands.find(d => d.id === prev.id);
                return updated ? { ...updated, onVote: prev.onVote } : null;
              });
            }}
            onProjectClick={(id) => console.log("View project", id)}
          />
        )}
      </AnimatePresence>

      {/* Complaint Detail Modal */}
      <AnimatePresence>
        {selectedComplaint && (
          <ComplaintDetail
            complaint={selectedComplaint}
            onClose={() => setSelectedComplaint(null)}
            onVote={() => handleComplaintVote(selectedComplaint.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Demand Card Component for Masonry Grid
function DemandCard({
  demand,
  onVote,
  onClick,
  formatTimeAgo,
  statusColors,
  statusLabels,
}: {
  demand: Demand;
  onVote: (id: string, type: "up" | "down") => void;
  onClick: () => void;
  formatTimeAgo: (ts: number) => string;
  statusColors: Record<string, string>;
  statusLabels: Record<string, string>;
}) {
  const voteScore = demand.upvotes - demand.downvotes;

  return (
    <motion.div
      className="rounded-xl bg-white overflow-hidden shadow-sm"
      whileHover={{ y: -2 }}
      onClick={onClick}
    >
      {/* Cover Image */}
      {demand.coverImage && (
        <div className="relative">
          <img 
            src={demand.coverImage} 
            alt={demand.title}
            className="w-full h-32 object-cover"
          />
          {demand.prizeAmount && (
            <div className="absolute top-2 right-2 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              💰 ¥{(demand.prizeAmount / 1000).toFixed(0)}k
            </div>
          )}
        </div>
      )}

      <div className="p-3">
        {/* Status Badge */}
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${statusColors[demand.status]}`}>
            {statusLabels[demand.status]}
          </span>
          {!demand.coverImage && demand.prizeAmount && (
            <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
              💰 ¥{(demand.prizeAmount / 1000).toFixed(0)}k
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-sm text-zinc-900 line-clamp-2 leading-tight">
          {demand.title}
        </h3>

        {/* Description - only show for text-only cards */}
        {!demand.coverImage && (
          <p className="mt-1.5 text-xs text-zinc-500 line-clamp-3 leading-relaxed">
            {demand.description}
          </p>
        )}

        {/* Building indicator */}
        {demand.status === "building" && demand.buildingProjects && demand.buildingProjects.length > 0 && (
          <div className="mt-2 flex items-center gap-1">
            <div className="flex -space-x-1">
              {demand.buildingProjects.slice(0, 3).map((_, i) => (
                <div key={i} className="h-4 w-4 rounded-full bg-blue-100 border border-white flex items-center justify-center text-[8px]">
                  📱
                </div>
              ))}
            </div>
            <span className="text-[10px] text-blue-600">{demand.buildingProjects.length}个项目</span>
          </div>
        )}

        {/* Footer */}
        <div className="mt-2 pt-2 border-t border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {demand.author.avatar ? (
              <img src={demand.author.avatar} alt="" className="h-4 w-4 rounded-full object-cover" />
            ) : (
              <div className="h-4 w-4 rounded-full bg-zinc-200 flex items-center justify-center text-[8px]">
                {demand.author.name.charAt(0)}
              </div>
            )}
            <span className="text-[10px] text-zinc-500 truncate max-w-[60px]">
              {demand.author.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Vote */}
            <button
              onClick={(e) => { e.stopPropagation(); onVote(demand.id, "up"); }}
              className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] transition ${
                demand.userVote === "up" 
                  ? "bg-rose-100 text-rose-600" 
                  : "text-zinc-400 hover:bg-zinc-100"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                <path d="M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777Z" />
              </svg>
              <span className="font-medium">{voteScore}</span>
            </button>
            
            {/* Comments */}
            <span className="flex items-center gap-0.5 text-[10px] text-zinc-400">
              💬 {demand.commentCount}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


// Complaint Card Component (Xiaohongshu style pure text card)
function ComplaintCard({
  complaint,
  onVote,
  onClick,
  formatTimeAgo,
}: {
  complaint: Complaint;
  onVote: () => void;
  onClick: () => void;
  formatTimeAgo: (ts: number) => string;
}) {
  return (
    <motion.div
      className={`rounded-xl overflow-hidden shadow-sm ${complaint.bgColor} cursor-pointer`}
      whileHover={{ y: -2 }}
      onClick={onClick}
    >
      {/* Content */}
      <div className="p-4">
        {/* Category Badge */}
        <div className="mb-2">
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white">
            #{complaint.category}
          </span>
        </div>

        {/* Main Text */}
        <p className="text-sm text-white font-medium leading-relaxed">
          {complaint.content}
        </p>

        {/* Pain Points */}
        <div className="mt-3 flex flex-wrap gap-1">
          {complaint.painPoints.map((point, idx) => (
            <span
              key={idx}
              className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] text-white/90"
            >
              😤 {point}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black/10 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {complaint.author.avatar ? (
            <img src={complaint.author.avatar} alt="" className="h-5 w-5 rounded-full border border-white/30" />
          ) : (
            <div className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] text-white">
              {complaint.author.name.charAt(0)}
            </div>
          )}
          <span className="text-[10px] text-white/80">{complaint.author.name}</span>
          <span className="text-[10px] text-white/50">· {formatTimeAgo(complaint.createdAt)}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Vote */}
          <button
            onClick={(e) => { e.stopPropagation(); onVote(); }}
            className={`flex items-center gap-1 text-[10px] transition ${
              complaint.userVoted ? "text-white" : "text-white/60"
            }`}
          >
            <span>{complaint.userVoted ? "❤️" : "🤍"}</span>
            <span className="font-medium">{complaint.upvotes}</span>
          </button>
          
          {/* Comments */}
          <span className="flex items-center gap-1 text-[10px] text-white/60">
            💬 {complaint.commentCount}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
