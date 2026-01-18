import { useState } from "react";
import { mockUsers, statusColors } from "./UsersPage";

type Task = {
  id: string;
  title: string;
  description: string;
  targetUser?: typeof mockUsers[0];
  progress: number;
  total: number;
  reward: string;
  status: "pending" | "in_progress" | "completed";
  expiresAt: string;
};

const mockTasks: Task[] = [
  {
    id: "t1",
    title: "每日破冰挑战",
    description: "向 3 位同场 Hackathon 选手发起对话",
    progress: 1,
    total: 3,
    reward: "+50 曝光值",
    status: "in_progress",
    expiresAt: "今日 23:59",
  },
  {
    id: "t2",
    title: "深度链接",
    description: "与李明保持至少 5 轮对话交流",
    targetUser: mockUsers[0],
    progress: 2,
    total: 5,
    reward: "+30 曝光值",
    status: "in_progress",
    expiresAt: "3 天内",
  },
  {
    id: "t3",
    title: "项目探索",
    description: "浏览并评价 10 个项目",
    progress: 10,
    total: 10,
    reward: "+20 曝光值",
    status: "completed",
    expiresAt: "已完成",
  },
  {
    id: "t4",
    title: "扩展人脉",
    description: "添加 2 位新的 Hackathon 好友",
    progress: 0,
    total: 2,
    reward: "+40 曝光值",
    status: "pending",
    expiresAt: "本周内",
  },
];

const exposureStats = {
  current: 320,
  rank: 28,
  totalUsers: 156,
  weeklyGrowth: 85,
};

export default function TasksPage() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const inProgressTasks = mockTasks.filter((t) => t.status === "in_progress");
  const pendingTasks = mockTasks.filter((t) => t.status === "pending");
  const completedTasks = mockTasks.filter((t) => t.status === "completed");

  return (
    <div className="flex h-full flex-col bg-zinc-50">
      <header
        className="border-b border-zinc-200 bg-white/90 px-4 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
      >
        <h1 className="text-lg font-semibold text-zinc-900">任务</h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-6 rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-zinc-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-rose-500">我的曝光值</p>
              <p className="mt-1 text-3xl font-bold text-zinc-900">{exposureStats.current}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500">排名</p>
              <p className="text-lg font-semibold text-zinc-900">
                {exposureStats.rank} <span className="text-sm text-zinc-400">/ {exposureStats.totalUsers}</span>
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-rose-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            本周增长 +{exposureStats.weeklyGrowth}
          </div>
        </div>

        {inProgressTasks.length > 0 && (
          <section className="mb-6">
            <p className="mb-3 text-sm font-medium text-zinc-600">进行中</p>
            <div className="space-y-3">
              {inProgressTasks.map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
              ))}
            </div>
          </section>
        )}

        {pendingTasks.length > 0 && (
          <section className="mb-6">
            <p className="mb-3 text-sm font-medium text-zinc-600">待开始</p>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
              ))}
            </div>
          </section>
        )}

        {completedTasks.length > 0 && (
          <section className="mb-6">
            <p className="mb-3 text-sm font-medium text-zinc-600">已完成</p>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">曝光机制</p>
          <p className="text-sm leading-relaxed text-zinc-500">
            完成破冰任务可获得曝光值，曝光值越高，你的名片在用户列表和项目页的展示优先级越高。保持活跃、积极互动是提升曝光的关键！
          </p>
        </div>
      </main>

      {selectedTask && (
        <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
}

function TaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
  const progressPercent = (task.progress / task.total) * 100;
  const isCompleted = task.status === "completed";

  return (
    <div
      className={`rounded-2xl border p-4 shadow-sm active:bg-zinc-50 ${
        isCompleted ? "border-emerald-200 bg-emerald-50/50" : "border-zinc-200 bg-white"
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-zinc-900">{task.title}</h3>
            {isCompleted && (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-emerald-500"><path d="M20 6 9 17l-5-5"/></svg>
            )}
          </div>
          <p className="mt-1 text-sm text-zinc-500">{task.description}</p>
        </div>
        {task.targetUser && (
          <img
            src={task.targetUser.avatar}
            alt={task.targetUser.name}
            className="h-10 w-10 rounded-xl border border-zinc-200 object-cover"
          />
        )}
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-zinc-500">
            {task.progress} / {task.total}
          </span>
          <span className={isCompleted ? "text-emerald-600" : "text-rose-500"}>{task.reward}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-200">
          <div
            className={`h-full rounded-full transition-all ${isCompleted ? "bg-emerald-500" : "bg-rose-500"}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <p className="mt-2 text-xs text-zinc-400">{task.expiresAt}</p>
    </div>
  );
}

function TaskDetailModal({ task, onClose }: { task: Task; onClose: () => void }) {
  const isCompleted = task.status === "completed";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-t-3xl border-t border-zinc-200 bg-white px-6 pb-8 pt-6"
        onClick={(e) => e.stopPropagation()}
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 32px)" }}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-zinc-300" />

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">{task.title}</h2>
            <p className="mt-1 text-sm text-zinc-500">{task.description}</p>
          </div>
          {task.targetUser && (
            <img
              src={task.targetUser.avatar}
              alt={task.targetUser.name}
              className="h-14 w-14 rounded-2xl border border-zinc-200 object-cover"
            />
          )}
        </div>

        <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-600">任务进度</span>
            <span className="font-semibold text-zinc-900">
              {task.progress} / {task.total}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-200">
            <div
              className={`h-full rounded-full ${isCompleted ? "bg-emerald-500" : "bg-rose-500"}`}
              style={{ width: `${(task.progress / task.total) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <span className="text-sm text-rose-600">完成奖励</span>
          <span className="font-semibold text-rose-500">{task.reward}</span>
        </div>

        <div className="mt-4 text-center text-xs text-zinc-400">截止：{task.expiresAt}</div>

        {!isCompleted ? (
          <button className="mt-5 w-full rounded-full bg-rose-500 py-3 text-sm font-semibold text-white active:bg-rose-600">
            {task.status === "pending" ? "开始任务" : "继续任务"}
          </button>
        ) : (
          <div className="mt-5 flex items-center justify-center gap-2 py-3 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M20 6 9 17l-5-5"/></svg>
            任务已完成
          </div>
        )}
      </div>
    </div>
  );
}
