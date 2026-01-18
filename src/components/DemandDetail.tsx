import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface DemandData {
  id: string;
  title: string;
  description: string;
  category: "feature" | "tool" | "integration" | "other";
  status: "open" | "building" | "solved";
  upvotes: number;
  downvotes: number;
  userVote?: "up" | "down" | null;
  prizeAmount?: number;
  coverImage?: string;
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
  onVote?: (type: "up" | "down") => void;
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar?: string;
  };
  content: string;
  likes: number;
  createdAt: number;
  isLiked?: boolean;
}

interface DemandDetailProps {
  demand: DemandData;
  onClose: () => void;
  onVote: (type: "up" | "down") => void;
  onProjectClick?: (projectId: string) => void;
}

// Mock comments
const mockComments: Comment[] = [
  { id: "c1", author: { name: "技术大牛", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=tech" }, content: "这个需求太刚需了！我们团队正在考虑做这个方向", likes: 42, createdAt: Date.now() - 2 * 60 * 60 * 1000 },
  { id: "c2", author: { name: "产品经理小王" }, content: "建议可以加入AI推荐功能，根据用户历史行为自动匹配", likes: 28, createdAt: Date.now() - 5 * 60 * 60 * 1000 },
  { id: "c3", author: { name: "设计师阿花", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=flower" }, content: "UI/UX方面有什么具体要求吗？我可以帮忙出设计稿", likes: 15, createdAt: Date.now() - 8 * 60 * 60 * 1000 },
  { id: "c4", author: { name: "全栈工程师" }, content: "技术选型上建议用 React + Node，可以快速出MVP", likes: 12, createdAt: Date.now() - 12 * 60 * 60 * 1000 },
  { id: "c5", author: { name: "创业者老李", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=li" }, content: "这个市场确实有空白，我之前调研过类似产品都不太好用", likes: 8, createdAt: Date.now() - 24 * 60 * 60 * 1000 },
];

export default function DemandDetail({
  demand,
  onClose,
  onVote,
  onProjectClick,
}: DemandDetailProps) {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState("");
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const categoryLabels: Record<string, string> = {
    feature: "🎯 功能需求",
    tool: "🔧 工具需求",
    integration: "🔗 集成需求",
    other: "💡 其他需求",
  };

  const statusLabels: Record<string, string> = {
    open: "🔥 寻求方案",
    building: "🚧 正在建造",
    solved: "✅ 已有方案",
  };

  const statusColors: Record<string, string> = {
    open: "bg-amber-500 text-white",
    building: "bg-blue-500 text-white",
    solved: "bg-emerald-500 text-white",
  };

  const formatTimeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    if (mins < 60) return `${mins}分钟前`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    return `${days}天前`;
  };

  const voteScore = demand.upvotes - demand.downvotes;

  // Generate AI Summary
  const generateSummary = async () => {
    setIsLoadingSummary(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const topComments = [...comments].sort((a, b) => b.likes - a.likes).slice(0, 3);
    const summary = `📊 **热门观点总结**\n\n` +
      `1. 市场认可度高：多位开发者表示这是刚需，市场存在空白\n` +
      `2. 技术建议：推荐使用 React + Node 快速出 MVP，可考虑加入 AI 推荐\n` +
      `3. 资源支持：有设计师愿意提供 UI/UX 设计支持\n\n` +
      `💬 最高赞评论来自 @${topComments[0]?.author.name}`;
    
    setAiSummary(summary);
    setIsLoadingSummary(false);
  };

  // Like comment
  const likeComment = (commentId: string) => {
    setComments(prev => prev.map(c => {
      if (c.id !== commentId) return c;
      return {
        ...c,
        likes: c.isLiked ? c.likes - 1 : c.likes + 1,
        isLiked: !c.isLiked,
      };
    }));
  };

  // Submit comment
  const submitComment = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: `c${Date.now()}`,
      author: { name: "我", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=me" },
      content: newComment,
      likes: 0,
      createdAt: Date.now(),
    };
    setComments(prev => [comment, ...prev]);
    setNewComment("");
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
        <h1 className="text-lg font-semibold text-zinc-900">需求详情</h1>
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M15.75 4.5a3 3 0 1 1 .825 2.066l-8.421 4.679a3.002 3.002 0 0 1 0 1.51l8.421 4.679a3 3 0 1 1-.729 1.31l-8.421-4.678a3 3 0 1 1 0-4.132l8.421-4.679a3 3 0 0 1-.096-.755Z" clipRule="evenodd" />
          </svg>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {/* Cover Image */}
        {demand.coverImage && (
          <img src={demand.coverImage} alt={demand.title} className="w-full h-48 object-cover" />
        )}

        {/* Hero Section */}
        <div className={`px-4 py-5 ${
          demand.status === "open" ? "bg-gradient-to-br from-amber-500 to-orange-500" :
          demand.status === "building" ? "bg-gradient-to-br from-blue-500 to-cyan-500" :
          "bg-gradient-to-br from-emerald-500 to-teal-500"
        } text-white`}>
          <div className="flex items-center gap-2 mb-2">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[demand.status]}`}>
              {statusLabels[demand.status]}
            </span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {categoryLabels[demand.category]}
            </span>
          </div>
          <h2 className="text-xl font-bold">{demand.title}</h2>
          
          <div className="mt-3 flex items-center gap-3">
            {demand.author.avatar ? (
              <img src={demand.author.avatar} alt="" className="h-8 w-8 rounded-full border-2 border-white/30" />
            ) : (
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                {demand.author.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="text-sm font-medium">{demand.author.name} {demand.author.isCompany && "🏢"}</p>
              <p className="text-xs text-white/70">{formatTimeAgo(demand.createdAt)}</p>
            </div>
          </div>
        </div>

        {/* Vote & Prize */}
        <div className="mx-4 -mt-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onVote("up")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm transition ${
                demand.userVote === "up" ? "bg-rose-100 text-rose-600" : "bg-zinc-100 text-zinc-500"
              }`}
            >
              👍 {demand.upvotes}
            </button>
            <span className={`text-lg font-bold ${voteScore > 0 ? "text-emerald-600" : "text-zinc-500"}`}>
              {voteScore > 0 ? "+" : ""}{voteScore}
            </span>
            <button
              onClick={() => onVote("down")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm transition ${
                demand.userVote === "down" ? "bg-blue-100 text-blue-600" : "bg-zinc-100 text-zinc-500"
              }`}
            >
              👎 {demand.downvotes}
            </button>
          </div>
          {demand.prizeAmount && (
            <div className="text-right">
              <p className="text-xs text-amber-600">💰 悬赏</p>
              <p className="text-lg font-bold text-amber-700">¥{demand.prizeAmount.toLocaleString()}</p>
            </div>
          )}
        </div>

        <div className="px-4 py-4 space-y-5">
          {/* Description */}
          <section>
            <h3 className="text-sm font-semibold text-zinc-900 mb-2">📋 需求描述</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{demand.description}</p>
          </section>

          {/* Building Projects */}
          {demand.status === "building" && demand.buildingProjects && demand.buildingProjects.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-zinc-900 mb-2">🚀 {demand.buildingProjects.length}个项目正在做</h3>
              <div className="space-y-2">
                {demand.buildingProjects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => onProjectClick?.(p.id)}
                    className="w-full flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-left"
                  >
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">📱</div>
                    <span className="font-medium text-zinc-900">{p.title}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* AI Summary Section */}
          <section className="rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-purple-900 flex items-center gap-1">
                🤖 AI 智能总结
              </h3>
              <button
                onClick={generateSummary}
                disabled={isLoadingSummary}
                className="flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 transition hover:bg-purple-200 disabled:opacity-50"
              >
                {isLoadingSummary ? (
                  <>
                    <svg className="h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    分析中...
                  </>
                ) : (
                  <>🔄 {aiSummary ? "刷新" : "生成总结"}</>
                )}
              </button>
            </div>
            
            {aiSummary ? (
              <div className="text-sm text-purple-800 whitespace-pre-line leading-relaxed">
                {aiSummary}
              </div>
            ) : (
              <p className="text-sm text-purple-600/70 text-center py-4">
                点击上方按钮，AI 将为你总结热门评论观点
              </p>
            )}
          </section>

          {/* Comments Section */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-zinc-900">💬 评论 ({comments.length})</h3>
              <select className="text-xs text-zinc-500 bg-transparent">
                <option>按热度</option>
                <option>按时间</option>
              </select>
            </div>
            
            <div className="space-y-3">
              {comments.map(comment => (
                <div key={comment.id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                  <div className="flex items-start gap-2">
                    {comment.author.avatar ? (
                      <img src={comment.author.avatar} alt="" className="h-8 w-8 rounded-full" />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-medium">
                        {comment.author.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-zinc-900">{comment.author.name}</span>
                        <span className="text-[10px] text-zinc-400">{formatTimeAgo(comment.createdAt)}</span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-600">{comment.content}</p>
                      <button
                        onClick={() => likeComment(comment.id)}
                        className={`mt-2 flex items-center gap-1 text-xs transition ${
                          comment.isLiked ? "text-rose-500" : "text-zinc-400"
                        }`}
                      >
                        {comment.isLiked ? "❤️" : "🤍"} {comment.likes}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Comment Input */}
      <div
        className="absolute bottom-0 left-0 right-0 border-t border-zinc-200 bg-white px-4 py-3 flex items-center gap-2"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
      >
        <input
          type="text"
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          placeholder="发表你的看法..."
          className="flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm placeholder:text-zinc-400 focus:border-rose-300 focus:outline-none"
          onKeyDown={e => e.key === "Enter" && submitComment()}
        />
        <button
          onClick={submitComment}
          disabled={!newComment.trim()}
          className="rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white disabled:bg-zinc-300"
        >
          发送
        </button>
      </div>
    </motion.div>
  );
}
