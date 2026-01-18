import { motion } from "framer-motion";

export interface ProfileCardData {
  name: string;
  avatar: string;
  title: string;
  status: string;
  bio: string;
  tags: string[];
  stats: {
    hackathons: number;
    projects: number;
    connections: number;
  };
  recentHackathons: string[];
  recentProjects: { name: string; role: string }[];
}

interface ProfileCardPreviewProps {
  profile: ProfileCardData;
  onClose: () => void;
}

const statusColors: Record<string, string> = {
  寻找合作: "bg-rose-100 text-rose-600 border-rose-200",
  在校: "bg-blue-100 text-blue-600 border-blue-200",
  工作中: "bg-zinc-100 text-zinc-600 border-zinc-200",
  实习中: "bg-amber-100 text-amber-600 border-amber-200",
};

export default function ProfileCardPreview({ profile, onClose }: ProfileCardPreviewProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className="relative h-28 bg-gradient-to-br from-rose-400 via-rose-500 to-pink-500">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.1)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          
          {/* Close hint */}
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/20 px-2 py-1 text-[10px] text-white/80 backdrop-blur">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
            点击关闭
          </div>

          {/* "Preview" badge */}
          <div className="absolute left-3 top-3 rounded-full bg-white/20 px-2 py-1 text-[10px] font-medium text-white backdrop-blur">
            👀 名片预览
          </div>
        </div>

        {/* Avatar - positioned to overlap header */}
        <div className="relative -mt-14 flex justify-center">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-28 w-28 rounded-3xl border-4 border-white object-cover shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="px-5 pb-6 pt-3">
          {/* Name and Title */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-zinc-900">{profile.name}</h2>
            <p className="mt-0.5 text-sm text-zinc-500">{profile.title}</p>
            <span className={`mt-2 inline-block rounded-full border px-3 py-0.5 text-xs ${statusColors[profile.status] || "bg-zinc-100 text-zinc-600 border-zinc-200"}`}>
              {profile.status}
            </span>
          </div>

          {/* Stats */}
          <div className="mt-4 flex justify-center gap-6 border-b border-zinc-100 pb-4">
            <div className="text-center">
              <p className="text-lg font-semibold text-zinc-900">{profile.stats.hackathons}</p>
              <p className="text-[10px] text-zinc-400">Hackathon</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-zinc-900">{profile.stats.projects}</p>
              <p className="text-[10px] text-zinc-400">项目</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-zinc-900">{profile.stats.connections}</p>
              <p className="text-[10px] text-zinc-400">连接</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-4">
            <p className="line-clamp-2 text-center text-sm leading-relaxed text-zinc-600">
              {profile.bio}
            </p>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {profile.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Recent Hackathons */}
          {profile.recentHackathons.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-center text-[10px] uppercase tracking-widest text-zinc-400">
                最近参与
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {profile.recentHackathons.slice(0, 3).map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] text-rose-600"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons - simulated */}
          <div className="mt-5 flex gap-2">
            <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white py-2.5 text-sm font-medium text-zinc-700 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              打招呼
            </button>
            <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-rose-500 py-2.5 text-sm font-medium text-white shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" x2="19" y1="8" y2="14"/>
                <line x1="22" x2="16" y1="11" y2="11"/>
              </svg>
              连接
            </button>
          </div>

          {/* Hint text */}
          <p className="mt-4 text-center text-[10px] text-zinc-400">
            这是其他人看到你名片时的样子
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
