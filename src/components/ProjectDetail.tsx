import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProjectData {
  id: string;
  title: string;
  desc: string;
  stage: string;
  cover: string;
  videoUrl?: string;  // Demo video URL
  tags: string[];
  hackathon: string;
  members: {
    id: string;
    name: string;
    avatar: string;
    role: string;
  }[];
  problem?: string;
  solution?: string;
  targetUsers?: string;
  demoUrl?: string;
  isRecruiting?: boolean; // Whether the team is looking for members
  recruitingRoles?: string[]; // Roles they're looking for
  // AI Summary fields
  aiSummary?: {
    pros: string[];
    cons: string[];
  };
  // Vibe coding tools used for development
  devTools?: string[];
}

interface ProjectDetailProps {
  project: ProjectData;
  onClose: () => void;
  onUserClick?: (userId: string) => void;
  onHackathonClick?: (hackathonName: string) => void;
  onApplyToJoin?: (projectId: string, message: string, skills: string[]) => void;
}

// Stage progress component
function StageProgressBar({ stage }: { stage: string }) {
  const stages = ["Idea", "Demo", "已上线"];
  const stageIndex = stages.indexOf(stage);
  const progress = stageIndex >= 0 ? ((stageIndex + 1) / stages.length) * 100 : 33;
  
  const stageConfig: Record<string, { color: string; bgColor: string; emoji: string }> = {
    Idea: { color: "bg-zinc-400", bgColor: "bg-zinc-100", emoji: "💡" },
    Demo: { color: "bg-amber-500", bgColor: "bg-amber-100", emoji: "🔧" },
    已上线: { color: "bg-emerald-500", bgColor: "bg-emerald-100", emoji: "🚀" },
  };
  
  const config = stageConfig[stage] || stageConfig["Idea"];
  
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{config.emoji}</span>
          <span className="text-sm font-medium text-zinc-700">{stage}</span>
        </div>
        <span className="text-xs text-zinc-400">{Math.round(progress)}%</span>
      </div>
      <div className={`h-2 w-full rounded-full ${config.bgColor} overflow-hidden`}>
        <motion.div
          className={`h-full rounded-full ${config.color}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-1">
        {stages.map((s, idx) => (
          <span
            key={s}
            className={`text-[10px] ${
              idx <= stageIndex ? "text-zinc-600 font-medium" : "text-zinc-300"
            }`}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

// Join Application Modal
function JoinApplicationModal({
  project,
  onClose,
  onSubmit,
}: {
  project: ProjectData;
  onClose: () => void;
  onSubmit: (message: string, skills: string[]) => void;
}) {
  const [message, setMessage] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const skillOptions = [
    "前端开发", "后端开发", "移动开发", "AI/ML",
    "产品设计", "UI/UX", "项目管理", "市场运营",
    "数据分析", "区块链", "硬件", "其他"
  ];

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSubmit = async () => {
    if (selectedSkills.length === 0) return;
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    onSubmit(message, selectedSkills);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-lg rounded-t-3xl bg-white"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        onClick={e => e.stopPropagation()}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {submitted ? (
          // Success state
          <div className="px-6 py-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-emerald-600">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            </motion.div>
            <h3 className="text-lg font-semibold text-zinc-900">申请已发送！</h3>
            <p className="mt-2 text-sm text-zinc-500">
              {project.title} 团队会收到你的申请，请耐心等待回复
            </p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-zinc-900 py-3 font-medium text-white"
            >
              好的
            </button>
          </div>
        ) : (
          // Application form
          <>
            <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
              <h3 className="text-lg font-semibold text-zinc-900">申请加入团队</h3>
              <button onClick={onClose} className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                </svg>
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto px-6 py-4">
              {/* Project info */}
              <div className="mb-5 flex items-center gap-3 rounded-xl bg-zinc-50 p-3">
                <img src={project.cover} alt={project.title} className="h-12 w-12 rounded-lg object-cover" />
                <div>
                  <h4 className="font-medium text-zinc-900">{project.title}</h4>
                  <p className="text-xs text-zinc-500">{project.members.length} 位成员 · {project.stage}</p>
                </div>
              </div>

              {/* Recruiting roles hint */}
              {project.recruitingRoles && project.recruitingRoles.length > 0 && (
                <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 p-3">
                  <p className="text-xs font-medium text-blue-700 mb-2">🎯 团队正在寻找</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.recruitingRoles.map(role => (
                      <span key={role} className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills selection */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  你的技能 <span className="text-rose-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                        selectedSkills.includes(skill)
                          ? "bg-rose-500 text-white"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  自我介绍（选填）
                </label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="介绍一下你自己，为什么想加入这个项目..."
                  className="w-full resize-none rounded-xl border border-zinc-200 p-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100"
                  rows={4}
                />
              </div>
            </div>

            {/* Submit button */}
            <div className="border-t border-zinc-100 px-6 py-4">
              <button
                onClick={handleSubmit}
                disabled={selectedSkills.length === 0 || isSubmitting}
                className={`w-full rounded-xl py-3.5 font-semibold text-white transition ${
                  selectedSkills.length === 0
                    ? "bg-zinc-300 cursor-not-allowed"
                    : isSubmitting
                    ? "bg-rose-400"
                    : "bg-gradient-to-r from-rose-500 to-orange-500 active:scale-[0.98]"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    发送中...
                  </span>
                ) : (
                  "🚀 发送申请"
                )}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

// Tool configuration for dev tools display
function getToolConfig(tool: string): { icon: string; bgColor: string; textColor: string; borderColor: string } {
  const configs: Record<string, { icon: string; bgColor: string; textColor: string; borderColor: string }> = {
    "Claude Code": { icon: "🟠", bgColor: "bg-orange-50", textColor: "text-orange-700", borderColor: "border-orange-200" },
    "Cursor": { icon: "⚡", bgColor: "bg-purple-50", textColor: "text-purple-700", borderColor: "border-purple-200" },
    "Youware": { icon: "✨", bgColor: "bg-rose-50", textColor: "text-rose-700", borderColor: "border-rose-200" },
    "Figma": { icon: "🎨", bgColor: "bg-pink-50", textColor: "text-pink-700", borderColor: "border-pink-200" },
    "Gemini": { icon: "💎", bgColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-200" },
    "AI Studio": { icon: "🤖", bgColor: "bg-emerald-50", textColor: "text-emerald-700", borderColor: "border-emerald-200" },
    "秒哒": { icon: "⚡", bgColor: "bg-amber-50", textColor: "text-amber-700", borderColor: "border-amber-200" },
    "豆包应用": { icon: "🫘", bgColor: "bg-teal-50", textColor: "text-teal-700", borderColor: "border-teal-200" },
    "Trae": { icon: "🔧", bgColor: "bg-indigo-50", textColor: "text-indigo-700", borderColor: "border-indigo-200" },
    "Kiro": { icon: "🌟", bgColor: "bg-cyan-50", textColor: "text-cyan-700", borderColor: "border-cyan-200" },
    "Windsurf": { icon: "🏄", bgColor: "bg-sky-50", textColor: "text-sky-700", borderColor: "border-sky-200" },
    "v0": { icon: "🔮", bgColor: "bg-violet-50", textColor: "text-violet-700", borderColor: "border-violet-200" },
    "Bolt": { icon: "⚡", bgColor: "bg-yellow-50", textColor: "text-yellow-700", borderColor: "border-yellow-200" },
    "Replit": { icon: "💻", bgColor: "bg-slate-50", textColor: "text-slate-700", borderColor: "border-slate-200" },
    "Lovable": { icon: "💜", bgColor: "bg-fuchsia-50", textColor: "text-fuchsia-700", borderColor: "border-fuchsia-200" },
  };
  return configs[tool] || { icon: "🔧", bgColor: "bg-zinc-50", textColor: "text-zinc-700", borderColor: "border-zinc-200" };
}

export default function ProjectDetail({
  project,
  onClose,
  onUserClick,
  onHackathonClick,
  onApplyToJoin,
}: ProjectDetailProps) {
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState<{ pros: string[]; cons: string[] } | null>(null);

  // Check if the project is recruiting (mock: projects in Idea/Demo stage are recruiting)
  const isRecruiting = project.isRecruiting ?? (project.stage !== "已上线");
  const recruitingRoles = project.recruitingRoles ?? ["前端开发", "产品设计"];

  const handleApplySubmit = (message: string, skills: string[]) => {
    onApplyToJoin?.(project.id, message, skills);
    // Modal handles its own success state
  };

  // Simulate AI generation based on project data
  const handleGenerateAISummary = async () => {
    setIsGeneratingAI(true);
    
    // Simulate AI API call with delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate contextual summary based on project data
    const prosTemplates = [
      `项目定位清晰，针对${project.targetUsers || "目标用户"}的痛点`,
      project.stage === "已上线" ? "已完成产品验证，市场反馈积极" : "具备快速迭代的潜力",
      `技术栈涉及 ${project.tags.slice(0, 2).join("、")}，具有创新性`,
      `团队配置完整，共 ${project.members.length} 人协作`,
      project.solution ? `解决方案可行性高：${project.solution.slice(0, 30)}...` : "概念新颖，市场竞争较少",
    ];
    
    const consTemplates = [
      project.stage === "Idea" ? "项目仍在概念阶段，需要更多验证" : "可考虑进一步完善用户体验",
      `${project.tags[0] || "AI"} 领域竞争激烈，需持续迭代`,
      project.members.length < 3 ? "团队规模较小，可能需要更多人手" : "可考虑拓展更多用户场景",
      "商业模式有待进一步明确",
    ];
    
    setGeneratedSummary({
      pros: prosTemplates.slice(0, 4),
      cons: consTemplates.slice(0, 3),
    });
    setIsGeneratingAI(false);
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col bg-white"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        <header
          className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-4"
          style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)" }}
        >
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <div className="w-9" />
        </header>

        <main className="flex-1 overflow-y-auto pb-24">
          <div className="relative h-56">
            <img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="text-2xl font-bold text-white">{project.title}</h1>
              <button
                onClick={() => onHackathonClick?.(project.hackathon)}
                className="mt-1 flex items-center gap-1 text-sm text-white/80 underline-offset-2 hover:underline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <path d="M8 21h8"/><path d="M12 15V3"/>
                </svg>
                {project.hackathon}
              </button>
            </div>
          </div>

          <div className="px-4 py-5">
            {/* Recruiting Banner */}
            {isRecruiting && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🙋</span>
                  <span className="font-semibold text-rose-700">招募队友中</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {recruitingRoles.map(role => (
                    <span key={role} className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                      {role}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-rose-600/80">有兴趣？点击下方按钮申请加入团队</p>
              </motion.div>
            )}

            {/* Stage Progress Bar */}
            <div className="mb-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
              <StageProgressBar stage={project.stage} />
            </div>

            {/* AI Summary Generate Button */}
            {!project.aiSummary && !generatedSummary && (
              <button
                onClick={handleGenerateAISummary}
                disabled={isGeneratingAI}
                className="mb-5 w-full rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-4 text-left transition active:scale-[0.99] disabled:opacity-70"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{isGeneratingAI ? "✨" : "🤖"}</span>
                    <span className="font-semibold text-violet-700">
                      {isGeneratingAI ? "AI 正在分析中..." : "AI 智能分析"}
                    </span>
                  </div>
                  {isGeneratingAI ? (
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" style={{ animationDelay: "300ms" }} />
                    </div>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-violet-500">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  )}
                </div>
                {!isGeneratingAI && (
                  <p className="mt-1.5 text-xs text-violet-600/70">点击生成项目优缺点分析，助你快速了解项目</p>
                )}
              </button>
            )}

            {/* Generated AI Summary */}
            {generatedSummary && !project.aiSummary && (
              <motion.section 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-4 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">✨</span>
                  <p className="text-sm font-semibold text-zinc-700">AI 项目分析</p>
                  <span className="ml-auto rounded-full bg-violet-100 px-2 py-0.5 text-[10px] text-violet-600">刚生成</span>
                </div>
                
                {/* Pros */}
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-emerald-600">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">优点</span>
                  </div>
                  <ul className="space-y-1.5 pl-6">
                    {generatedSummary.pros.map((pro, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="text-sm text-zinc-600 leading-relaxed"
                      >
                        <span className="text-emerald-500 mr-1.5">•</span>{pro}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                {/* Cons */}
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-amber-600">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                        <line x1="12" y1="9" x2="12" y2="13"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-amber-700">待改进</span>
                  </div>
                  <ul className="space-y-1.5 pl-6">
                    {generatedSummary.cons.map((con, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="text-sm text-zinc-600 leading-relaxed"
                      >
                        <span className="text-amber-500 mr-1.5">•</span>{con}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.section>
            )}

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600">
                  {tag}
                </span>
              ))}
            </div>

            <section className="mt-5">
              <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">项目简介</p>
              <p className="text-sm leading-relaxed text-zinc-600">{project.desc}</p>
            </section>

            {project.problem && (
              <section className="mt-5">
                <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">解决的问题</p>
                <p className="text-sm leading-relaxed text-zinc-600">{project.problem}</p>
              </section>
            )}

            {project.solution && (
              <section className="mt-5">
                <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">解决方案</p>
                <p className="text-sm leading-relaxed text-zinc-600">{project.solution}</p>
              </section>
            )}

            {project.targetUsers && (
              <section className="mt-5">
                <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">目标用户</p>
                <p className="text-sm leading-relaxed text-zinc-600">{project.targetUsers}</p>
              </section>
            )}

            {/* AI Summary - Pros and Cons */}
            {project.aiSummary && (
              <section className="mt-5 rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">✨</span>
                  <p className="text-sm font-semibold text-zinc-700">AI 项目分析</p>
                </div>
                
                {/* Pros */}
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-emerald-600">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">优点</span>
                  </div>
                  <ul className="space-y-1.5 pl-6">
                    {project.aiSummary.pros.map((pro, i) => (
                      <li key={i} className="text-sm text-zinc-600 leading-relaxed">
                        <span className="text-emerald-500 mr-1.5">•</span>{pro}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Cons */}
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-amber-600">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                        <line x1="12" y1="9" x2="12" y2="13"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-amber-700">待改进</span>
                  </div>
                  <ul className="space-y-1.5 pl-6">
                    {project.aiSummary.cons.map((con, i) => (
                      <li key={i} className="text-sm text-zinc-600 leading-relaxed">
                        <span className="text-amber-500 mr-1.5">•</span>{con}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            <section className="mt-6">
              <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">团队成员 ({project.members.length})</p>
              <div className="flex flex-wrap gap-3">
                {project.members.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => onUserClick?.(member.id)}
                    className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 transition active:bg-zinc-50"
                  >
                    <img src={member.avatar} alt={member.name} className="h-9 w-9 rounded-full object-cover" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-zinc-900">{member.name}</p>
                      <p className="text-xs text-zinc-400">{member.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Vibe Coding Tools Section */}
            {project.devTools && project.devTools.length > 0 && (
              <section className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-base">🛠️</span>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">开发工具</p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 p-4">
                  <p className="text-xs text-zinc-500 mb-3">这个项目使用以下 Vibe Coding 工具开发</p>
                  <div className="flex flex-wrap gap-2">
                    {project.devTools.map((tool) => {
                      const toolConfig = getToolConfig(tool);
                      return (
                        <span
                          key={tool}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${toolConfig.bgColor} ${toolConfig.textColor} border ${toolConfig.borderColor}`}
                        >
                          <span>{toolConfig.icon}</span>
                          {tool}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-700 shadow-sm active:bg-zinc-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" x2="21" y1="14" y2="3"/>
                </svg>
                查看 Demo
              </a>
            )}
          </div>
        </main>

        {/* Fixed bottom apply button */}
        {isRecruiting && (
          <div
            className="absolute bottom-0 left-0 right-0 border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
          >
            <button
              onClick={() => setShowJoinModal(true)}
              className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 py-3.5 font-semibold text-white shadow-lg transition active:scale-[0.98]"
            >
              🙋 申请加入团队
            </button>
          </div>
        )}
      </motion.div>

      {/* Join Application Modal */}
      <AnimatePresence>
        {showJoinModal && (
          <JoinApplicationModal
            project={{ ...project, recruitingRoles }}
            onClose={() => setShowJoinModal(false)}
            onSubmit={handleApplySubmit}
          />
        )}
      </AnimatePresence>
    </>
  );
}
