import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HackathonDetail, { HackathonData, ComputeSponsor, VenueSponsor, PrizeSponsor, MediaSponsor, ToolSponsor, Sponsor } from "../components/HackathonDetail";
import ProjectDetail, { ProjectData } from "../components/ProjectDetail";
import NetworkGraph, { PersonNode, ProjectNode, ViewMode } from "../components/NetworkGraph";
import ProfileCardPreview from "../components/ProfileCardPreview";

const myProfile = {
  id: "me",
  name: "小何",
  avatar: "/images/my-avatar.jpg",
  title: "独立开发者 / AI 爱好者",
  status: "寻找合作",
  bio: "热爱用技术解决真实痛点，最近在探索 AI + 教育方向。希望找到志同道合的伙伴一起参加下一场 Hackathon！",
  tags: ["React", "Python", "LLM", "产品思维"],
  stats: {
    hackathons: 3,
    projects: 2,
    connections: 42,
  },
};

// 算力赞助商 - Compute Sponsors
const computeSponsors: ComputeSponsor[] = [
  { id: "cs1", name: "MiniMax", logoUrl: "/sponsors/minimax.jpg", icon: "🔮", resourceValue: "100万API调用" },
  { id: "cs2", name: "DeepSeek", logoUrl: "/sponsors/deepseek.jpeg", icon: "🔍", resourceValue: "V3模型免费" },
  { id: "cs3", name: "智谱AI", logoUrl: "/sponsors/zhipu.jpg", icon: "🧠", resourceValue: "GLM-4无限调用" },
  { id: "cs4", name: "Qodo", logoUrl: "/sponsors/qodo.svg", icon: "🤖", resourceValue: "$5,000算力" },
  { id: "cs5", name: "ModelScope", logoUrl: "/sponsors/modelscope.png", icon: "🌐", resourceValue: "模型托管" },
  { id: "cs6", name: "Youware", logoUrl: "/sponsors/youware.jpg", icon: "⚡", resourceValue: "Pro会员×50" },
  { id: "cs7", name: "阶跃星辰", logoUrl: "", icon: "⭐", resourceValue: "50万Token" },
  { id: "cs8", name: "OpenAI", logoUrl: "", icon: "🌟", resourceValue: "GPT-4o调用" },
];

// 场地赞助商
const venueSponsors: VenueSponsor[] = [
  { id: "vs1", name: "优客工场", icon: "🏢", venue: "中关村创业大街·梦想实验室", capacity: 200, amenities: ["WiFi", "电源", "茶歇", "投影仪"] },
  { id: "vs2", name: "氪空间", icon: "⚡", venue: "上海张江高科技园区", capacity: 180, amenities: ["WiFi", "24小时空调", "茶水间"] },
  { id: "vs3", name: "创新工场", icon: "🚀", venue: "深圳南山科技园", capacity: 250, amenities: ["WiFi", "演播厅", "直播间"] },
];

// 奖品赞助商
const prizeSponsors: PrizeSponsor[] = [
  { id: "ps1", name: "苹果", icon: "🍎", prizes: ["MacBook Pro M3", "iPad Pro", "AirPods Max"], totalValue: 50000 },
  { id: "ps2", name: "索尼", icon: "🎮", prizes: ["PS5 Pro", "WH-1000XM5耳机"], totalValue: 35000 },
  { id: "ps3", name: "大疆", icon: "🚁", prizes: ["Mavic 3 Pro", "DJI Osmo Pocket 3"], totalValue: 28000 },
];

// 媒体赞助商
const mediaSponsors: MediaSponsor[] = [
  { id: "ms1", name: "36氪", icon: "📱", platform: "科技媒体", coverage: "500万+读者" },
  { id: "ms2", name: "极客公园", icon: "🎯", platform: "科技社区", coverage: "100万+开发者" },
  { id: "ms3", name: "B站科技", icon: "📺", platform: "视频平台", coverage: "1000万+观众" },
];

// 工具赞助商
const toolSponsors: ToolSponsor[] = [
  { id: "ts1", name: "Figma", icon: "🎨", toolType: "设计工具", benefit: "Pro会员×30" },
  { id: "ts2", name: "GitHub", icon: "🐙", toolType: "代码托管", benefit: "Copilot免费" },
  { id: "ts3", name: "Notion", icon: "📝", toolType: "协作工具", benefit: "团队版×20" },
];

// 主赞助商
const mainSponsors: Sponsor[] = [
  { id: "s1", name: "字节跳动", logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/TikTok_logo.svg/150px-TikTok_logo.svg.png", hackathonTier: "platinum", sponsorAmount: 500000 },
  { id: "s2", name: "腾讯", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Tencent_Logo.svg/200px-Tencent_Logo.svg.png", hackathonTier: "gold", sponsorAmount: 200000 },
  { id: "s3", name: "阿里云", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Alibaba-cloud-logo-grey-2-01.png", hackathonTier: "silver", sponsorAmount: 100000 },
];

// Mock Hackathon Data - with sponsors
const hackathonsData: HackathonData[] = [
  {
    id: "h1",
    name: "X-Hackathon 2025",
    date: "2025年3月15-17日",
    location: "杭州·西湖区",
    venue: "浙江省杭州市西湖区三墩镇灯彩街1008号 阿里云 云谷园区",
    participants: [
      { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "后端" },
      { id: "u2", name: "李华", avatar: "https://i.pravatar.cc/150?u=lihua", role: "前端" },
      { id: "u3", name: "王芳", avatar: "https://i.pravatar.cc/150?u=wangfang", role: "设计" },
    ],
    projects: [
      { id: "p1", name: "MindFocus", desc: "基于脑波反馈的专注力训练工具", stage: "Demo" },
    ],
    sponsors: mainSponsors,
    computeSponsors: computeSponsors,
    venueSponsors: [venueSponsors[0]],
    prizeSponsors: prizeSponsors,
    mediaSponsors: mediaSponsors,
    toolSponsors: toolSponsors,
  },
  {
    id: "h2",
    name: "DoraHacks",
    date: "2024年11月8-10日",
    location: "天津·南开区",
    venue: "天开高教科创园(核心区)",
    participants: [
      { id: "u5", name: "刘洋", avatar: "https://i.pravatar.cc/150?u=liuyang", role: "全栈" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "AI" },
    ],
    projects: [
      { id: "p3", name: "SeniorLink", desc: "为老年人设计的一键呼叫小程序", stage: "已上线" },
    ],
    sponsors: [
      { id: "s4", name: "DoraHacks", logoUrl: "https://images.crunchbase.com/image/upload/c_pad,h_170,w_170,f_auto,b_white,q_auto:eco,dpr_1/v1449236098/yxsgkxaapjqhwgv9ckdo.png", hackathonTier: "platinum", sponsorAmount: 300000 },
    ],
    computeSponsors: [computeSponsors[1], computeSponsors[2], computeSponsors[6], computeSponsors[7]],
    venueSponsors: [venueSponsors[1]],
    prizeSponsors: [prizeSponsors[1], prizeSponsors[2]],
    mediaSponsors: [mediaSponsors[0], mediaSponsors[2]],
    toolSponsors: [toolSponsors[0], toolSponsors[2]],
  },
  {
    id: "h3",
    name: "Hackathon China",
    date: "2024年6月1-3日",
    location: "深圳·南山区",
    venue: "深圳湾科技生态园-10a栋",
    participants: [
      { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "后端" },
      { id: "u10", name: "郑婷", avatar: "https://i.pravatar.cc/150?u=zhengting", role: "运营" },
    ],
    projects: [
      { id: "p5", name: "TalkCoach", desc: "模拟真实面试场景的 AI 语音陪练助手", stage: "Demo" },
    ],
    sponsors: [
      { id: "s9", name: "华为云", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Huawei_logo.svg/200px-Huawei_logo.svg.png", hackathonTier: "platinum", sponsorAmount: 600000 },
      { id: "s10", name: "百度AI", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Baidu_logo.svg/200px-Baidu_logo.svg.png", hackathonTier: "gold", sponsorAmount: 250000 },
    ],
    computeSponsors: computeSponsors.slice(0, 6),
    venueSponsors: [venueSponsors[2]],
    prizeSponsors: prizeSponsors,
    mediaSponsors: mediaSponsors,
    toolSponsors: toolSponsors,
  },
];

// Mock Projects Data - Simplified
const projectsData: ProjectData[] = [
  {
    id: "p1",
    title: "MindFocus",
    desc: "基于脑波反馈的专注力训练工具，帮助用户保持深度工作状态。",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=800&fit=crop",
    tags: ["BCI", "健康", "AI"],
    hackathon: "X-Hackathon 2025",
    problem: "现代人注意力分散严重，难以进入深度工作状态。",
    solution: "通过脑波传感器实时监测用户注意力状态，提供个性化专注力训练。",
    targetUsers: "知识工作者、学生、创作者",
    members: [
      { id: "me", name: "林晓", avatar: "https://i.pravatar.cc/150?u=linxiao", role: "前端 Lead" },
      { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "后端" },
      { id: "u2", name: "李华", avatar: "https://i.pravatar.cc/150?u=lihua", role: "AI 算法" },
    ],
    aiSummary: {
      pros: [
        "创新性强：将脑波检测与专注力训练结合，市场差异化明显",
        "刚需场景：远程办公时代，专注力提升是普遍痛点",
        "数据驱动：用户可以量化自己的专注力提升进度",
        "技术壁垒高：BCI+AI 的组合门槛较高，不易被复制",
      ],
      cons: [
        "硬件依赖：需要配套脑波传感器，增加用户使用门槛",
        "市场教育成本：大众对脑波设备接受度仍需培养",
        "隐私顾虑：脑波数据敏感，可能引发用户隐私担忧",
      ],
    },
  },
  {
    id: "p5",
    title: "TalkCoach",
    desc: "模拟真实面试场景的 AI 语音陪练助手，支持多种面试类型。",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=800&fit=crop",
    tags: ["求职", "语音AI", "教育"],
    hackathon: "Hackathon China",
    problem: "面试紧张、缺乏练习机会，导致面试表现不佳。",
    solution: "AI 驱动的虚拟面试官，提供 24/7 面试练习。",
    targetUsers: "求职者、应届毕业生",
    members: [
      { id: "me", name: "林晓", avatar: "https://i.pravatar.cc/150?u=linxiao", role: "产品 / 全栈" },
      { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "后端" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "语音 AI" },
    ],
    aiSummary: {
      pros: [
        "高频刚需：求职面试练习是每年数百万毕业生的痛点",
        "AI 成熟：语音识别和对话 AI 技术已较成熟，可行性高",
        "低成本规模化：边际成本低，易于规模化运营",
        "数据反馈闭环：可以提供详细的表现分析和改进建议",
      ],
      cons: [
        "竞争激烈：已有多个面试练习产品，需要差异化竞争",
        "季节性强：主要集中在毕业求职季，用户活跃度波动大",
        "真实感不足：AI 面试官难以完全模拟真人面试官的风格",
      ],
    },
  },
];

// 人脉网络数据 - 只有人物
const personConnections: PersonNode[] = [
  { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "开发者", title: "后端工程师", tags: ["Go", "Rust", "分布式"], connections: ["u2", "u3"] },
  { id: "u2", name: "李华", avatar: "https://i.pravatar.cc/150?u=lihua", role: "开发者", title: "AI 算法工程师", tags: ["LLM", "PyTorch"], connections: ["u1"] },
  { id: "u3", name: "王芳", avatar: "https://i.pravatar.cc/150?u=wangfang", role: "产品", title: "产品设计师", tags: ["Figma", "用户研究"], connections: ["u1"] },
  { id: "u5", name: "刘洋", avatar: "https://i.pravatar.cc/150?u=liuyang", role: "开发者", title: "全栈工程师", tags: ["React", "Node.js"], connections: ["u6"] },
  { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "开发者", title: "语音 AI 专家", tags: ["语音AI", "NLP"], connections: ["u5"] },
  { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "开发者", title: "后端架构师", tags: ["微服务", "K8s"], connections: ["u10"] },
  { id: "u10", name: "郑婷", avatar: "https://i.pravatar.cc/150?u=zhengting", role: "销售", title: "商务拓展", tags: ["BD", "运营"], connections: ["u9"] },
  { id: "inv1", name: "陈总", avatar: "https://i.pravatar.cc/150?u=chenzhong", role: "投资人", title: "天使投资人", tags: ["AI", "SaaS"], connections: [] },
  { id: "inv2", name: "李总", avatar: "https://i.pravatar.cc/150?u=lizhong", role: "投资人", title: "VC 合伙人", tags: ["硬科技", "医疗"], connections: [] },
];

// 项目关系数据 - 用于展示项目相关性
const projectRelations: ProjectNode[] = [
  { id: "p1", name: "MindFocus", desc: "基于脑波反馈的专注力训练工具", stage: "Demo", hackathon: "X-Hackathon 2025", tags: ["BCI", "健康", "AI", "专注力"], cover: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop" },
  { id: "p2", name: "SeniorLink", desc: "为老年人设计的一键呼叫小程序", stage: "已上线", hackathon: "DoraHacks", tags: ["养老", "小程序", "健康"], cover: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop" },
  { id: "p3", name: "TalkCoach", desc: "模拟真实面试场景的 AI 语音陪练助手", stage: "Demo", hackathon: "Hackathon China", tags: ["求职", "语音AI", "教育"], cover: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop" },
  { id: "p4", name: "CodeMentor", desc: "AI 驱动的编程学习平台", stage: "Idea", hackathon: "ETH Beijing", tags: ["教育", "AI", "编程"] },
  { id: "p5", name: "FocusApp", desc: "番茄钟 + AI 助手提升工作效率", stage: "Demo", hackathon: "ProductHunt Launch", tags: ["效率", "AI", "专注力"] },
  { id: "p6", name: "HealthTrack", desc: "智能健康数据追踪和分析平台", stage: "已上线", hackathon: "Health Hack", tags: ["健康", "数据", "AI"] },
  { id: "p7", name: "AItutor", desc: "个性化 AI 学习辅导系统", stage: "Demo", hackathon: "EduHack 2024", tags: ["教育", "AI", "个性化"] },
];

const statusColors: Record<string, string> = {
  寻找合作: "bg-rose-100 text-rose-600 border-rose-200",
  在校: "bg-blue-100 text-blue-600 border-blue-200",
  工作中: "bg-zinc-100 text-zinc-600 border-zinc-200",
  实习中: "bg-amber-100 text-amber-600 border-amber-200",
};

const stageColors: Record<string, string> = {
  Idea: "bg-zinc-100 text-zinc-600",
  Demo: "bg-amber-100 text-amber-600",
  已上线: "bg-emerald-100 text-emerald-600",
};

type DetailView = 
  | { type: "hackathon"; data: HackathonData }
  | { type: "project"; data: ProjectData }
  | { type: "hackathonList" }
  | { type: "projectList" }
  | { type: "network" }  // 人脉网络
  | { type: "projectRelations" }  // 项目关系图
  | { type: "profilePreview" }
  | { type: "wechatQrcode" }
  | null;

export default function MePage() {
  const [editMode, setEditMode] = useState(false);
  const [detailView, setDetailView] = useState<DetailView>(null);

  const handleHackathonClick = (hackathonName: string) => {
    const hackathon = hackathonsData.find(h => h.name === hackathonName);
    if (hackathon) {
      setDetailView({ type: "hackathon", data: hackathon });
    }
  };

  const handleProjectClick = (projectId: string) => {
    const project = projectsData.find(p => p.id === projectId);
    if (project) {
      setDetailView({ type: "project", data: project });
    }
  };

  const handleConnectionsClick = () => {
    setDetailView({ type: "network" });
  };

  const handleProjectRelationsClick = () => {
    setDetailView({ type: "projectRelations" });
  };

  return (
    <div className="flex h-full flex-col bg-zinc-50">
      <header
        className="flex items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
      >
        <h1 className="text-lg font-semibold text-zinc-900">我</h1>
        <button
          className="flex h-9 items-center gap-1 rounded-full bg-zinc-100 px-3 text-sm text-zinc-600 active:bg-zinc-200"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? "完成" : "编辑"}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-5">
        <div className="flex flex-col items-center text-center">
          <img
            src={myProfile.avatar}
            alt={myProfile.name}
            className="h-24 w-24 rounded-3xl border-2 border-rose-300 object-cover shadow-sm"
          />
          <h2 className="mt-4 text-2xl font-semibold text-zinc-900">{myProfile.name}</h2>
          <p className="mt-1 text-sm text-zinc-500">{myProfile.title}</p>
          <span className={`mt-3 rounded-full border px-3 py-1 text-xs ${statusColors[myProfile.status]}`}>
            {myProfile.status}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={() => setDetailView({ type: "hackathonList" })}
            className="rounded-2xl border border-zinc-200 bg-white py-3 text-center shadow-sm transition active:bg-zinc-50"
          >
            <p className="text-xl font-semibold text-zinc-900">{myProfile.stats.hackathons}</p>
            <p className="mt-1 text-xs text-zinc-400">Hackathon</p>
          </button>
          <button
            onClick={() => setDetailView({ type: "projectList" })}
            className="rounded-2xl border border-zinc-200 bg-white py-3 text-center shadow-sm transition active:bg-zinc-50"
          >
            <p className="text-xl font-semibold text-zinc-900">{myProfile.stats.projects}</p>
            <p className="mt-1 text-xs text-zinc-400">项目</p>
          </button>
          <button
            onClick={handleProjectRelationsClick}
            className="rounded-2xl border border-zinc-200 bg-white py-3 text-center shadow-sm transition active:bg-zinc-50"
          >
            <p className="text-xl font-semibold text-zinc-900">{projectRelations.length}</p>
            <p className="mt-1 text-xs text-zinc-400">项目关系</p>
          </button>
          <button
            onClick={handleConnectionsClick}
            className="rounded-2xl border border-zinc-200 bg-white py-3 text-center shadow-sm transition active:bg-zinc-50"
          >
            <p className="text-xl font-semibold text-zinc-900">{myProfile.stats.connections}</p>
            <p className="mt-1 text-xs text-zinc-400">人脉网络</p>
          </button>
        </div>

        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="mb-2 text-xs uppercase tracking-widest text-zinc-400">自我介绍</p>
          <p className="text-sm leading-relaxed text-zinc-600">{myProfile.bio}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">技能标签</p>
          <div className="flex flex-wrap gap-2">
            {myProfile.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">项目履历</p>
          <div className="space-y-2">
            {projectsData.map((proj) => (
              <button
                key={proj.id}
                onClick={() => handleProjectClick(proj.id)}
                className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 transition active:bg-zinc-100"
              >
                <span className="text-sm text-zinc-700">{proj.title}</span>
                <span className="text-xs text-zinc-400">{proj.members.find(m => m.id === "me")?.role || "成员"}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-400">Hackathon 记录</p>
          <div className="flex flex-wrap gap-2">
            {hackathonsData.map((h) => (
              <button
                key={h.id}
                onClick={() => handleHackathonClick(h.name)}
                className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs text-rose-600 transition active:bg-rose-100"
              >
                {h.name}
              </button>
            ))}
          </div>
        </section>

        <button 
          onClick={() => setDetailView({ type: "profilePreview" })}
          className="mt-6 w-full rounded-full border border-zinc-300 bg-white py-3 text-sm font-medium text-zinc-700 shadow-sm active:bg-zinc-50"
        >
          预览名片（别人看到的样子）
        </button>

        <button 
          onClick={() => setDetailView({ type: "wechatQrcode" })}
          className="mt-3 w-full rounded-full bg-emerald-500 py-3 text-sm font-medium text-white shadow-sm active:bg-emerald-600"
        >
          📱 添加我的微信
        </button>
      </main>

      {/* Detail Views */}
      <AnimatePresence>
        {/* Hackathon List View */}
        {detailView?.type === "hackathonList" && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-zinc-50"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <header
              className="flex items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 backdrop-blur"
              style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
            >
              <button
                onClick={() => setDetailView(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
              </button>
              <h1 className="text-lg font-semibold text-zinc-900">我的 Hackathon</h1>
            </header>
            <main className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {hackathonsData.map((hackathon) => (
                  <button
                    key={hackathon.id}
                    onClick={() => handleHackathonClick(hackathon.name)}
                    className="w-full rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition active:bg-zinc-50"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-zinc-900">{hackathon.name}</h3>
                        <p className="mt-1 text-sm text-zinc-500">{hackathon.date}</p>
                        <p className="text-sm text-zinc-400">{hackathon.location}</p>
                      </div>
                      <div className="flex -space-x-2">
                        {hackathon.participants.slice(0, 3).map((p) => (
                          <img
                            key={p.id}
                            src={p.avatar}
                            alt={p.name}
                            className="h-8 w-8 rounded-full border-2 border-white object-cover"
                          />
                        ))}
                        {hackathon.participants.length > 3 && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-zinc-100 text-xs text-zinc-500">
                            +{hackathon.participants.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                    {hackathon.venue && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-500">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        <span className="line-clamp-1">{hackathon.venue}</span>
                      </div>
                    )}
                    {hackathon.projects.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {hackathon.projects.map((proj) => (
                          <span
                            key={proj.id}
                            className={`rounded-full px-2 py-0.5 text-xs ${stageColors[proj.stage] || stageColors.Idea}`}
                          >
                            {proj.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </main>
          </motion.div>
        )}

        {/* Project List View */}
        {detailView?.type === "projectList" && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-zinc-50"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <header
              className="flex items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 backdrop-blur"
              style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
            >
              <button
                onClick={() => setDetailView(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
              </button>
              <h1 className="text-lg font-semibold text-zinc-900">我的项目</h1>
            </header>
            <main className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {projectsData.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="w-full rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm transition active:bg-zinc-50"
                  >
                    <div className="flex">
                      <img
                        src={project.cover}
                        alt={project.title}
                        className="h-28 w-24 object-cover"
                      />
                      <div className="flex-1 p-3 text-left">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-zinc-900">{project.title}</h3>
                          <span className={`rounded-full px-2 py-0.5 text-xs ${stageColors[project.stage] || stageColors.Idea}`}>
                            {project.stage}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{project.desc}</p>
                        <p className="mt-2 text-xs text-rose-500">{project.hackathon}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </main>
          </motion.div>
        )}

        {detailView?.type === "hackathon" && (
          <HackathonDetail
            hackathon={detailView.data}
            onClose={() => setDetailView(null)}
            onProjectClick={(id) => {
              const project = projectsData.find(p => p.id === id);
              if (project) {
                setDetailView({ type: "project", data: project });
              }
            }}
            onUserClick={(userId) => {
              console.log("View user:", userId);
            }}
          />
        )}
        {detailView?.type === "project" && (
          <ProjectDetail
            project={detailView.data}
            onClose={() => setDetailView(null)}
            onHackathonClick={(name) => {
              const hackathon = hackathonsData.find(h => h.name === name);
              if (hackathon) {
                setDetailView({ type: "hackathon", data: hackathon });
              }
            }}
            onUserClick={(userId) => {
              console.log("View user:", userId);
            }}
          />
        )}
        {detailView?.type === "network" && (
          <NetworkGraph
            mode="network"
            centerPerson={{
              id: myProfile.id,
              name: myProfile.name,
              avatar: myProfile.avatar,
            }}
            personNodes={personConnections}
            onClose={() => setDetailView(null)}
            onPersonClick={(person) => {
              console.log("View person:", person.id);
            }}
          />
        )}
        {detailView?.type === "projectRelations" && (
          <NetworkGraph
            mode="projects"
            projectNodes={projectRelations}
            centerProject={projectRelations.find(p => p.id === "p1")}
            onClose={() => setDetailView(null)}
            onProjectClick={(project) => {
              const proj = projectsData.find(p => p.id === project.id || p.title === project.name);
              if (proj) {
                setDetailView({ type: "project", data: proj });
              }
            }}
          />
        )}
        {detailView?.type === "profilePreview" && (
          <ProfileCardPreview
            profile={{
              name: myProfile.name,
              avatar: myProfile.avatar,
              title: myProfile.title,
              status: myProfile.status,
              bio: myProfile.bio,
              tags: myProfile.tags,
              stats: myProfile.stats,
              recentHackathons: hackathonsData.slice(0, 3).map(h => h.name),
              recentProjects: projectsData.slice(0, 2).map(p => ({
                name: p.title,
                role: p.members.find(m => m.id === "me")?.role || "成员"
              })),
            }}
            onClose={() => setDetailView(null)}
          />
        )}
        {/* WeChat QR Code Modal */}
        {detailView?.type === "wechatQrcode" && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailView(null)}
          >
            <motion.div
              className="w-full max-w-md rounded-t-3xl bg-white px-6 pb-8 pt-4"
              style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 32px)" }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Handle bar */}
              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-zinc-300" />
              
              <h3 className="text-center text-lg font-semibold text-zinc-900">添加微信好友</h3>
              <p className="mt-1 text-center text-sm text-zinc-500">长按图片保存，然后打开微信扫一扫</p>
              
              {/* QR Code Image */}
              <div className="mt-4 flex justify-center">
                <img
                  src="/images/wechat-qrcode.jpg"
                  alt="微信二维码"
                  className="w-64 h-64 rounded-2xl border border-zinc-200 object-contain shadow-sm"
                />
              </div>
              
              <div className="mt-5 space-y-3">
                <a
                  href="/images/wechat-qrcode.jpg"
                  download="wechat-qrcode.jpg"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 py-3 text-sm font-medium text-white shadow-sm active:bg-emerald-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" x2="12" y1="15" y2="3"/>
                  </svg>
                  保存二维码到相册
                </a>
                <button
                  onClick={() => setDetailView(null)}
                  className="w-full rounded-full border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-600 shadow-sm active:bg-zinc-50"
                >
                  关闭
                </button>
              </div>
              
              <p className="mt-4 text-center text-xs text-zinc-400">
                💡 提示：保存后打开微信 → 扫一扫 → 从相册选取
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
