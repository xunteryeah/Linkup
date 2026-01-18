import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ComplaintData {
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
  isInsight?: boolean; // 标记为需求洞察
}

interface ComplaintDetailProps {
  complaint: ComplaintData;
  onClose: () => void;
  onVote: () => void;
}

// Mock comments with insights
const getCommentsForComplaint = (complaintId: string): Comment[] => {
  const commentsByComplaint: Record<string, Comment[]> = {
    "c1": [
      { id: "cm1", author: { name: "黑客松老手", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=hacker" }, content: "太有共鸣了！我有个微信群专门存队友联系方式，但群里的人越来越多也越来越乱", likes: 67, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm2", author: { name: "产品汪" }, content: "💡 需求洞察：做一个黑客松队友通讯录，自动记录每次参赛的队友信息，支持标签和评价", likes: 89, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm3", author: { name: "全栈开发" }, content: "可以和黑客松平台打通，比赛结束自动同步队友信息", likes: 45, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
      { id: "cm4", author: { name: "UI设计师", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=ui" }, content: "💡 需求洞察：队友评价系统 - 合作愉快度、技能匹配度、沟通效率打分", likes: 72, createdAt: Date.now() - 4 * 60 * 60 * 1000, isInsight: true },
    ],
    "c2": [
      { id: "cm5", author: { name: "路演达人" }, content: "我现在都随身带移动硬盘备份Demo视频，血的教训啊", likes: 56, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm6", author: { name: "技术架构师", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=arch" }, content: "💡 需求洞察：路演助手App - 一键录屏备份、断网离线播放、设备故障快速切换", likes: 98, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm7", author: { name: "创业者" }, content: "建议做个云端实时备份的Demo播放器，就算电脑挂了也能用手机继续放", likes: 78, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
    ],
    "c3": [
      { id: "cm8", author: { name: "网络工程师", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=network" }, content: "黑客松WiFi带宽不够是常态，几百人同时联网必崩", likes: 123, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm9", author: { name: "后端大神" }, content: "💡 需求洞察：离线优先的开发环境 - 本地Mock服务、API缓存代理、断网自动切换", likes: 145, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm10", author: { name: "前端菜鸟" }, content: "求推荐好用的离线开发工具！每次都被网络坑死", likes: 34, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
      { id: "cm11", author: { name: "DevOps", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=devops" }, content: "💡 需求洞察：黑客松专用开发环境包 - 预装常用依赖、本地AI模型、模拟API", likes: 112, createdAt: Date.now() - 4 * 60 * 60 * 1000, isInsight: true },
    ],
    "c4": [
      { id: "cm12", author: { name: "连续创业者" }, content: "我参加过20+黑客松，坚持下来的项目不超过3个，太真实了", likes: 234, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm13", author: { name: "投资人小张", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=investor" }, content: "💡 需求洞察：黑客松项目孵化平台 - 赛后持续跟进、资源对接、定期复盘", likes: 189, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm14", author: { name: "产品经理" }, content: "其实很多项目值得继续，但大家回归本职工作就没精力了", likes: 156, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
      { id: "cm15", author: { name: "社区运营", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=community" }, content: "💡 需求洞察：项目接力机制 - 原团队放弃后可以让其他感兴趣的人接手继续开发", likes: 167, createdAt: Date.now() - 4 * 60 * 60 * 1000, isInsight: true },
    ],
    "c5": [
      { id: "cm16", author: { name: "全栈码农" }, content: "Node版本管理是老大难问题了，nvm也救不了", likes: 89, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm17", author: { name: "云原生专家", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=cloud" }, content: "💡 需求洞察：一键开发环境 - 扫码加入项目自动配置好所有环境和依赖", likes: 178, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm18", author: { name: "初级开发" }, content: "每次黑客松前两小时都在配环境，太浪费时间了", likes: 67, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
    ],
    "c6": [
      { id: "cm19", author: { name: "终身学习者" }, content: "B站倍速+暂停截图是我的学习日常，太累了", likes: 78, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
      { id: "cm20", author: { name: "EdTech创业者", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=edtech" }, content: "💡 需求洞察：AI学习助手 - 视频内容实时分析、自动生成笔记、不懂的地方智能标记", likes: 156, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
      { id: "cm21", author: { name: "大学生" }, content: "希望有个工具能把视频讲的内容自动变成思维导图", likes: 112, createdAt: Date.now() - 3 * 60 * 60 * 1000 },
    ],
  };
  return commentsByComplaint[complaintId] || [
    { id: "default1", author: { name: "热心网友" }, content: "深有同感！", likes: 12, createdAt: Date.now() - 1 * 60 * 60 * 1000 },
    { id: "default2", author: { name: "产品人" }, content: "💡 需求洞察：这里藏着一个真实的用户痛点，值得深挖", likes: 34, createdAt: Date.now() - 2 * 60 * 60 * 1000, isInsight: true },
  ];
};

export default function ComplaintDetail({
  complaint,
  onClose,
  onVote,
}: ComplaintDetailProps) {
  const [comments, setComments] = useState<Comment[]>(getCommentsForComplaint(complaint.id));
  const [newComment, setNewComment] = useState("");

  const formatTimeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    if (mins < 60) return `${mins}分钟前`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    return `${days}天前`;
  };

  const handleLikeComment = (commentId: string) => {
    setComments(prev => prev.map(c => {
      if (c.id !== commentId) return c;
      return { ...c, likes: c.isLiked ? c.likes - 1 : c.likes + 1, isLiked: !c.isLiked };
    }));
  };

  const handleSubmitComment = () => {
    if (!newComment.trim()) return;
    const newC: Comment = {
      id: `new-${Date.now()}`,
      author: { name: "我", avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=me" },
      content: newComment,
      likes: 0,
      createdAt: Date.now(),
    };
    setComments(prev => [newC, ...prev]);
    setNewComment("");
  };

  const insightComments = comments.filter(c => c.isInsight);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-hidden rounded-t-3xl bg-white"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className={`${complaint.bgColor} p-4 pb-6`}>
          {/* Close button */}
          <div className="flex justify-between items-start mb-3">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
              #{complaint.category}
            </span>
            <button onClick={onClose} className="text-white/80 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Complaint content */}
          <p className="text-white text-lg font-medium leading-relaxed">{complaint.content}</p>

          {/* Pain points */}
          <div className="mt-3 flex flex-wrap gap-2">
            {complaint.painPoints.map((point, idx) => (
              <span key={idx} className="rounded-full bg-white/20 px-2.5 py-1 text-xs text-white">
                😤 {point}
              </span>
            ))}
          </div>

          {/* Author & stats */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {complaint.author.avatar ? (
                <img src={complaint.author.avatar} alt="" className="h-8 w-8 rounded-full border-2 border-white/30" />
              ) : (
                <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-sm text-white font-medium">
                  {complaint.author.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-white">{complaint.author.name}</p>
                <p className="text-xs text-white/60">{formatTimeAgo(complaint.createdAt)}</p>
              </div>
            </div>
            <button
              onClick={onVote}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                complaint.userVoted
                  ? "bg-white text-rose-500"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <span>{complaint.userVoted ? "❤️" : "🤍"}</span>
              <span>{complaint.upvotes}</span>
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto max-h-[calc(90vh-280px)]">
          {/* Insights section */}
          {insightComments.length > 0 && (
            <div className="border-b border-zinc-100 bg-amber-50 p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-800 mb-3">
                <span>💡</span> 需求洞察 ({insightComments.length})
              </h3>
              <div className="space-y-2">
                {insightComments.map(insight => (
                  <div key={insight.id} className="rounded-lg bg-white p-3 border border-amber-200">
                    <p className="text-sm text-zinc-700">{insight.content.replace("💡 需求洞察：", "")}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-zinc-500">{insight.author.name}</span>
                      <span className="flex items-center gap-1 text-xs text-amber-600">
                        <span>👍</span> {insight.likes}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments section */}
          <div className="p-4">
            <h3 className="text-sm font-semibold text-zinc-900 mb-3">
              💬 讨论 ({comments.length})
            </h3>
            <div className="space-y-4">
              {comments.map(comment => (
                <div key={comment.id} className={`flex gap-3 ${comment.isInsight ? "opacity-60" : ""}`}>
                  {comment.author.avatar ? (
                    <img src={comment.author.avatar} alt="" className="h-8 w-8 rounded-full shrink-0" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-zinc-100 flex items-center justify-center text-xs text-zinc-600 shrink-0">
                      {comment.author.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-900">{comment.author.name}</span>
                      <span className="text-xs text-zinc-400">{formatTimeAgo(comment.createdAt)}</span>
                      {comment.isInsight && (
                        <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700">洞察</span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-zinc-600">{comment.content}</p>
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`mt-1.5 flex items-center gap-1 text-xs transition ${
                        comment.isLiked ? "text-rose-500" : "text-zinc-400 hover:text-zinc-600"
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                        <path d="M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777Z" />
                      </svg>
                      <span>{comment.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comment input */}
        <div className="border-t border-zinc-200 bg-white p-4 pb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder="说说你的看法，或发现需求洞察..."
              className="flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none focus:border-rose-300 focus:bg-white"
              onKeyDown={e => e.key === "Enter" && handleSubmitComment()}
            />
            <button
              onClick={handleSubmitComment}
              disabled={!newComment.trim()}
              className="shrink-0 rounded-full bg-rose-500 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
            >
              发送
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
