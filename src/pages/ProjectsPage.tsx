import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, useMotionValue, useTransform, animate, PanInfo, AnimatePresence } from "framer-motion";
import ProjectDetail, { ProjectData } from "../components/ProjectDetail";
import HackathonDetail, { HackathonData, Sponsor, VenueSponsor, PrizeSponsor, MediaSponsor, ToolSponsor } from "../components/HackathonDetail";

const mockProjects: ProjectData[] = [
  {
    id: "p1",
    title: "时光爪印",
    desc: "AI生成宠物不同艺术风格的纪念照片",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop",
    videoUrl: "/videos/pawprint.mp4",
    tags: ["宠物", "AI生成", "艺术风格", "纪念"],
    hackathon: "X-Hackathon 2025",
    problem: "宠物主人希望为毛孩子留下独特的艺术纪念照，但传统摄影成本高且风格单一。",
    solution: "上传宠物照片，AI自动生成油画、水彩、赛博朋克、卡通等多种艺术风格的纪念照。",
    targetUsers: "宠物爱好者、宠物主人",
    devTools: ["Youware", "Stable Diffusion", "ControlNet"],
    members: [
      { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "后端" },
      { id: "u2", name: "李华", avatar: "https://i.pravatar.cc/150?u=lihua", role: "前端" },
      { id: "u3", name: "王芳", avatar: "https://i.pravatar.cc/150?u=wangfang", role: "设计" },
    ],
  },
  {
    id: "p2",
    title: "宠物时光机",
    desc: "AI让宠物穿越不同时代和风格",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=800&fit=crop",
    videoUrl: "/videos/pet-time-machine.mp4",
    tags: ["宠物", "AI换装", "时代穿越", "趣味"],
    hackathon: "X-Hackathon 2025",
    problem: "宠物主人想看到毛孩子不同造型和时代背景的有趣照片。",
    solution: "AI智能识别宠物，一键生成古风、蒸汽朋克、未来科幻、皇室贵族等风格造型照。",
    targetUsers: "宠物爱好者、社交媒体用户",
    devTools: ["Youware", "FLUX", "Gemini"],
    members: [
      { id: "u5", name: "刘洋", avatar: "https://i.pravatar.cc/150?u=liuyang", role: "全栈" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "AI" },
    ],
  },
  {
    id: "p3",
    title: "UnFold",
    desc: "视频讲解中自动生成拓展解析",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=800&fit=crop",
    videoUrl: "/videos/unfold.mp4",
    tags: ["视频解析", "知识拓展", "AI字幕", "教育"],
    hackathon: "Hackathon China",
    problem: "观看教学视频时，遇到专业术语或知识点难以快速理解和深入学习。",
    solution: "AI实时分析视频内容，自动识别关键概念并在侧边栏生成拓展解析、相关链接和知识图谱。",
    targetUsers: "学生、终身学习者、知识工作者",
    devTools: ["Youware", "Whisper", "GPT-4", "Claude"],
    members: [
      { id: "u8", name: "周琳", avatar: "https://i.pravatar.cc/150?u=zhoulin", role: "算法" },
      { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "后端" },
      { id: "u10", name: "郑婷", avatar: "https://i.pravatar.cc/150?u=zhengting", role: "产品" },
    ],
  },
  {
    id: "p4",
    title: "CubeAI",
    desc: "AI分镜头分析，为创作者提供灵感",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=800&fit=crop",
    videoUrl: "/videos/cubeai.mp4",
    tags: ["视频分析", "分镜头", "光影", "创作灵感"],
    hackathon: "X-Hackathon 2025",
    problem: "视频创作者难以快速分析优秀作品的镜头语言和拍摄技巧。",
    solution: "AI自动拆解视频分镜头，分析每个镜头的光感、视角、构图、运镜方式，为创作提供灵感参考。",
    targetUsers: "视频创作者、导演、摄影师、学习影视制作的学生",
    devTools: ["Youware", "GPT-4V", "FFmpeg", "OpenCV"],
    members: [
      { id: "u11", name: "黄磊", avatar: "https://i.pravatar.cc/150?u=huanglei", role: "算法" },
      { id: "u12", name: "陈思", avatar: "https://i.pravatar.cc/150?u=chensi", role: "前端" },
      { id: "u13", name: "林峰", avatar: "https://i.pravatar.cc/150?u=linfeng", role: "产品" },
    ],
  },
  {
    id: "p5",
    title: "宠小镜",
    desc: "用乐奇眼镜与宠物进行AR互动",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=800&fit=crop",
    videoUrl: "/videos/pet-glasses.mp4",
    tags: ["宠物", "AR眼镜", "智能硬件", "互动"],
    hackathon: "X-Hackathon 2025",
    problem: "传统宠物互动方式单一，主人希望有更新奇有趣的方式与毛孩子玩耍。",
    solution: "通过乐奇AR眼镜，实时识别宠物动作，叠加虚拟特效和互动游戏，创造全新的人宠交互体验。",
    targetUsers: "宠物主人、AR硬件爱好者",
    devTools: ["Youware", "ARKit", "乐奇SDK", "Unity"],
    members: [
      { id: "u14", name: "杨洁", avatar: "https://i.pravatar.cc/150?u=yangjie", role: "AR开发" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "AI" },
      { id: "u3", name: "王芳", avatar: "https://i.pravatar.cc/150?u=wangfang", role: "设计" },
    ],
  },
  {
    id: "p6",
    title: "TalkCoach",
    desc: "AI 模拟面试，24/7 语音陪练助手",
    stage: "Demo",
    cover: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=800&fit=crop",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    tags: ["求职", "语音AI", "教育"],
    hackathon: "Hackathon China",
    problem: "面试紧张、缺乏练习机会。",
    solution: "AI 驱动的虚拟面试官，提供 24/7 面试练习。",
    targetUsers: "求职者、应届毕业生",
    devTools: ["豆包应用", "Trae", "Kiro", "Windsurf"],
    members: [
      { id: "u10", name: "郑婷", avatar: "https://i.pravatar.cc/150?u=zhengting", role: "运营" },
      { id: "u11", name: "黄磊", avatar: "https://i.pravatar.cc/150?u=huanglei", role: "算法" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "语音 AI" },
      { id: "u4", name: "陈杰", avatar: "https://i.pravatar.cc/150?u=chenjie", role: "产品" },
      { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "后端" },
    ],
  },
  {
    id: "p5",
    title: "EcoTrack",
    desc: "扫描小票追踪碳足迹，兑换绿色积分",
    stage: "Idea",
    cover: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=800&fit=crop",
    tags: ["碳中和", "Web3", "激励"],
    hackathon: "ETH Beijing",
    problem: "个人碳足迹难以量化，缺乏减碳动力。",
    solution: "OCR 识别小票，自动计算碳足迹，通过积分激励减碳行为。",
    targetUsers: "环保意识强的年轻人",
    devTools: ["AI Studio", "秒哒", "v0"],
    members: [
      { id: "u8", name: "周琳", avatar: "https://i.pravatar.cc/150?u=zhoulin", role: "Smart Contract" },
      { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "后端" },
    ],
  },
  {
    id: "p6",
    title: "SeniorLink",
    desc: "老年人一键呼叫与社区互助小程序",
    stage: "已上线",
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=800&fit=crop",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    tags: ["适老化", "小程序", "社区"],
    hackathon: "DoraHacks",
    problem: "老年人遇到紧急情况时难以快速求助。",
    solution: "一键呼叫功能 + 社区互助网络，让老年人获得及时帮助。",
    targetUsers: "65岁以上老年人及其家属",
    devTools: ["Youware", "Gemini", "Figma"],
    members: [
      { id: "u5", name: "刘洋", avatar: "https://i.pravatar.cc/150?u=liuyang", role: "全栈" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "AI" },
      { id: "u7", name: "孙伟", avatar: "https://i.pravatar.cc/150?u=sunwei", role: "运营" },
    ],
    demoUrl: "https://example.com/seniorlink",
  },
];

// Mock sponsors for each hackathon
const hackathonSponsors: Record<string, Sponsor[]> = {
  "X-Hackathon 2025": [
    { id: "s1", name: "字节跳动", logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/TikTok_logo.svg/150px-TikTok_logo.svg.png", hackathonTier: "platinum", sponsorAmount: 500000 },
    { id: "s2", name: "腾讯", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Tencent_Logo.svg/200px-Tencent_Logo.svg.png", hackathonTier: "gold", sponsorAmount: 200000 },
    { id: "s3", name: "阿里云", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Alibaba-cloud-logo-grey-2-01.png", hackathonTier: "silver", sponsorAmount: 100000 },
  ],
  "DoraHacks": [
    { id: "s4", name: "DoraHacks", logoUrl: "https://images.crunchbase.com/image/upload/c_pad,h_170,w_170,f_auto,b_white,q_auto:eco,dpr_1/v1449236098/yxsgkxaapjqhwgv9ckdo.png", hackathonTier: "platinum", sponsorAmount: 300000 },
    { id: "s5", name: "Binance", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/12/Binance_logo.svg", hackathonTier: "gold", sponsorAmount: 150000 },
  ],
  "ETH Beijing": [
    { id: "s6", name: "以太坊基金会", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/120px-Ethereum-icon-purple.svg.png", hackathonTier: "platinum", sponsorAmount: 400000 },
    { id: "s7", name: "Polygon", logoUrl: "https://cryptologos.cc/logos/polygon-matic-logo.png", hackathonTier: "gold", sponsorAmount: 180000 },
    { id: "s8", name: "Chainlink", logoUrl: "https://cryptologos.cc/logos/chainlink-link-logo.png", hackathonTier: "silver", sponsorAmount: 80000 },
  ],
  "Hackathon China": [
    { id: "s9", name: "华为云", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Huawei_logo.svg/200px-Huawei_logo.svg.png", hackathonTier: "platinum", sponsorAmount: 600000 },
    { id: "s10", name: "百度AI", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Baidu_logo.svg/200px-Baidu_logo.svg.png", hackathonTier: "gold", sponsorAmount: 250000 },
  ],
};

// Compute sponsors - AI/算力赞助商 (使用圆形logo)
const computeSponsors = [
  { id: "cs1", name: "MiniMax", logoUrl: "/sponsors/minimax.jpg", icon: "🔮", resourceValue: "100万API调用" },
  { id: "cs2", name: "DeepSeek", logoUrl: "/sponsors/deepseek.jpeg", icon: "🔍", resourceValue: "V3模型免费" },
  { id: "cs3", name: "智谱AI", logoUrl: "/sponsors/zhipu.jpg", icon: "🧠", resourceValue: "GLM-4无限调用" },
  { id: "cs4", name: "Qodo", logoUrl: "/sponsors/qodo.svg", icon: "🤖", resourceValue: "$5,000算力" },
  { id: "cs5", name: "ModelScope", logoUrl: "/sponsors/modelscope.png", icon: "🌐", resourceValue: "模型托管" },
  { id: "cs6", name: "Youware", logoUrl: "/sponsors/youware.jpg", icon: "⚡", resourceValue: "Pro会员×50" },
  { id: "cs7", name: "阶跃星辰", logoUrl: "", icon: "⭐", resourceValue: "50万Token" },
  { id: "cs8", name: "百川智能", logoUrl: "", icon: "🌊", resourceValue: "200万Token" },
  { id: "cs9", name: "月之暗面", logoUrl: "", icon: "🌙", resourceValue: "Kimi无限使用" },
  { id: "cs10", name: "通义千问", logoUrl: "", icon: "💬", resourceValue: "千问Max调用" },
  { id: "cs11", name: "文心一言", logoUrl: "", icon: "📝", resourceValue: "4.0模型授权" },
  { id: "cs12", name: "讯飞星火", logoUrl: "", icon: "🔥", resourceValue: "语音识别额度" },
  { id: "cs13", name: "腾讯混元", logoUrl: "", icon: "🌐", resourceValue: "混元Pro权益" },
  { id: "cs14", name: "商汤科技", logoUrl: "", icon: "👁️", resourceValue: "图像API调用" },
  { id: "cs15", name: "零一万物", logoUrl: "", icon: "0️⃣", resourceValue: "Yi-Large额度" },
  { id: "cs16", name: "昆仑万维", logoUrl: "", icon: "🏔️", resourceValue: "天工API" },
  { id: "cs17", name: "Claude", logoUrl: "", icon: "🟠", resourceValue: "Opus×100" },
  { id: "cs18", name: "OpenAI", logoUrl: "", icon: "🌟", resourceValue: "GPT-4o调用" },
  { id: "cs19", name: "Midjourney", logoUrl: "", icon: "🎭", resourceValue: "Pro会员×30" },
  { id: "cs20", name: "Stability AI", logoUrl: "", icon: "🎨", resourceValue: "SDXL额度" },
  { id: "cs21", name: "Cohere", logoUrl: "", icon: "🔗", resourceValue: "Command R+" },
  { id: "cs22", name: "Hugging Face", logoUrl: "", icon: "🤗", resourceValue: "Inference API" },
  { id: "cs23", name: "Replicate", logoUrl: "", icon: "🔄", resourceValue: "$500额度" },
  { id: "cs24", name: "Together AI", logoUrl: "", icon: "🤝", resourceValue: "Llama免费" },
];

// 场地赞助商 - Venue Sponsors
const venueSponsors: VenueSponsor[] = [
  { id: "vs1", name: "优客工场", icon: "🏢", venue: "中关村创业大街·梦想实验室", capacity: 200, amenities: ["WiFi", "电源", "茶歇", "投影仪", "白板"] },
  { id: "vs2", name: "WeWork", icon: "🌐", venue: "望京SOHO Tower 3", capacity: 150, amenities: ["WiFi", "打印机", "会议室", "休息区"] },
  { id: "vs3", name: "氪空间", icon: "⚡", venue: "上海张江高科技园区", capacity: 180, amenities: ["WiFi", "24小时空调", "茶水间", "储物柜"] },
  { id: "vs4", name: "创新工场", icon: "🚀", venue: "深圳南山科技园", capacity: 250, amenities: ["WiFi", "演播厅", "录音棚", "直播间"] },
];

// 奖品赞助商 - Prize Sponsors
const prizeSponsors: PrizeSponsor[] = [
  { id: "ps1", name: "苹果", icon: "🍎", prizes: ["MacBook Pro M3", "iPad Pro", "AirPods Max"], totalValue: 50000 },
  { id: "ps2", name: "索尼", icon: "🎮", prizes: ["PS5 Pro", "WH-1000XM5耳机", "Alpha 7 相机"], totalValue: 35000 },
  { id: "ps3", name: "大疆", icon: "🚁", prizes: ["Mavic 3 Pro", "DJI Osmo Pocket 3", "DJI Mini 4 Pro"], totalValue: 28000 },
  { id: "ps4", name: "任天堂", icon: "🎮", prizes: ["Switch OLED", "健身环", "Pro手柄"], totalValue: 8000 },
  { id: "ps5", name: "Bose", icon: "🎧", prizes: ["QuietComfort Ultra", "SoundLink Max"], totalValue: 6000 },
  { id: "ps6", name: "戴森", icon: "💨", prizes: ["Supersonic吹风机", "V15吸尘器"], totalValue: 12000 },
];

// 媒体赞助商 - Media Sponsors
const mediaSponsors: MediaSponsor[] = [
  { id: "ms1", name: "36氪", icon: "📰", platform: "科技媒体", coverage: "全程报道" },
  { id: "ms2", name: "极客公园", icon: "🔬", platform: "科技社区", coverage: "专题访谈" },
  { id: "ms3", name: "机器之心", icon: "🤖", platform: "AI媒体", coverage: "项目评测" },
  { id: "ms4", name: "InfoQ", icon: "💻", platform: "技术社区", coverage: "技术分享" },
  { id: "ms5", name: "少数派", icon: "📱", platform: "数字生活", coverage: "产品评测" },
  { id: "ms6", name: "B站", icon: "📺", platform: "视频平台", coverage: "直播支持" },
  { id: "ms7", name: "抖音", icon: "🎵", platform: "短视频", coverage: "流量支持" },
  { id: "ms8", name: "虎嗅", icon: "🐯", platform: "商业媒体", coverage: "深度报道" },
];

// 工具赞助商 - Tool Sponsors
const toolSponsors: ToolSponsor[] = [
  { id: "ts1", name: "GitHub", icon: "🐙", toolType: "代码托管", benefit: "Pro×100" },
  { id: "ts2", name: "Vercel", icon: "▲", toolType: "部署平台", benefit: "Pro免费3月" },
  { id: "ts3", name: "Notion", icon: "📓", toolType: "协作工具", benefit: "团队版免费" },
  { id: "ts4", name: "Linear", icon: "📋", toolType: "项目管理", benefit: "1年免费" },
  { id: "ts5", name: "Supabase", icon: "⚡", toolType: "后端服务", benefit: "$500额度" },
  { id: "ts6", name: "Railway", icon: "🚂", toolType: "云服务", benefit: "$200额度" },
  { id: "ts7", name: "Cloudflare", icon: "☁️", toolType: "CDN/安全", benefit: "Pro免费" },
  { id: "ts8", name: "Sentry", icon: "🛡️", toolType: "错误监控", benefit: "Business×6月" },
];

// Mock Hackathon Data for navigation
const hackathonsData: HackathonData[] = [
  {
    id: "h1",
    name: "X-Hackathon 2025",
    date: "2025年3月15-17日",
    location: "北京·中关村",
    venue: "中关村创业大街·梦想实验室 3F",
    participants: [
      { id: "u1", name: "张明", avatar: "https://i.pravatar.cc/150?u=zhangming", role: "后端" },
      { id: "u2", name: "李华", avatar: "https://i.pravatar.cc/150?u=lihua", role: "前端" },
      { id: "u3", name: "王芳", avatar: "https://i.pravatar.cc/150?u=wangfang", role: "设计" },
      { id: "u4", name: "陈杰", avatar: "https://i.pravatar.cc/150?u=chenjie", role: "产品" },
    ],
    projects: [
      { id: "p1", name: "MindFocus", desc: "基于脑波反馈的专注力训练工具", stage: "Demo" },
    ],
    sponsors: hackathonSponsors["X-Hackathon 2025"],
    // 直接内联算力赞助商数据
    computeSponsors: [
      { id: "cs1", name: "MiniMax", logoUrl: "/sponsors/minimax.jpg", icon: "🔮", resourceValue: "100万API调用" },
      { id: "cs2", name: "DeepSeek", logoUrl: "/sponsors/deepseek.jpeg", icon: "🔍", resourceValue: "V3模型免费" },
      { id: "cs3", name: "智谱AI", logoUrl: "/sponsors/zhipu.jpg", icon: "🧠", resourceValue: "GLM-4无限调用" },
      { id: "cs4", name: "Qodo", logoUrl: "/sponsors/qodo.svg", icon: "🤖", resourceValue: "$5,000算力" },
      { id: "cs5", name: "ModelScope", logoUrl: "/sponsors/modelscope.png", icon: "🌐", resourceValue: "模型托管" },
      { id: "cs6", name: "Youware", logoUrl: "/sponsors/youware.jpg", icon: "⚡", resourceValue: "Pro会员×50" },
      { id: "cs7", name: "阶跃星辰", logoUrl: "", icon: "⭐", resourceValue: "50万Token" },
      { id: "cs8", name: "OpenAI", logoUrl: "", icon: "🌟", resourceValue: "GPT-4o调用" },
    ],
    venueSponsors: [venueSponsors[0]],
    prizeSponsors: [prizeSponsors[0], prizeSponsors[1], prizeSponsors[2]],
    mediaSponsors: [mediaSponsors[0], mediaSponsors[1], mediaSponsors[2], mediaSponsors[5]],
    toolSponsors: [toolSponsors[0], toolSponsors[1], toolSponsors[2], toolSponsors[4]],
  },
  {
    id: "h2",
    name: "DoraHacks",
    date: "2024年11月8-10日",
    location: "上海·张江",
    venue: "张江高科技园区·创新中心 B座",
    participants: [
      { id: "u5", name: "刘洋", avatar: "https://i.pravatar.cc/150?u=liuyang", role: "全栈" },
      { id: "u6", name: "赵静", avatar: "https://i.pravatar.cc/150?u=zhaojing", role: "AI" },
    ],
    projects: [
      { id: "p2", name: "SeniorLink", desc: "为老年人设计的一键呼叫小程序", stage: "已上线" },
    ],
    sponsors: hackathonSponsors["DoraHacks"],
    computeSponsors: [computeSponsors[1], computeSponsors[2], computeSponsors[6], computeSponsors[9], computeSponsors[18]],
    venueSponsors: [venueSponsors[2]],
    prizeSponsors: [prizeSponsors[3], prizeSponsors[4]],
    mediaSponsors: [mediaSponsors[3], mediaSponsors[4], mediaSponsors[6]],
    toolSponsors: [toolSponsors[3], toolSponsors[5], toolSponsors[6]],
  },
  {
    id: "h3",
    name: "ETH Beijing",
    date: "2024年9月20-22日",
    location: "北京·望京",
    venue: "望京SOHO Tower 3·12F",
    participants: [
      { id: "u8", name: "周琳", avatar: "https://i.pravatar.cc/150?u=zhoulin", role: "Smart Contract" },
      { id: "u9", name: "吴强", avatar: "https://i.pravatar.cc/150?u=wuqiang", role: "后端" },
    ],
    projects: [
      { id: "p3", name: "EcoTrack", desc: "通过扫描购物小票追踪个人碳足迹", stage: "Idea" },
    ],
    sponsors: hackathonSponsors["ETH Beijing"],
    computeSponsors: [computeSponsors[3], computeSponsors[7], computeSponsors[20], computeSponsors[21]],
    venueSponsors: [venueSponsors[1]],
    prizeSponsors: [prizeSponsors[2], prizeSponsors[5]],
    mediaSponsors: [mediaSponsors[2], mediaSponsors[7]],
    toolSponsors: [toolSponsors[4], toolSponsors[7]],
  },
  {
    id: "h4",
    name: "Hackathon China",
    date: "2024年6月1-3日",
    location: "深圳·南山",
    venue: "南山科技园·深圳湾创新广场",
    participants: [
      { id: "u10", name: "郑婷", avatar: "https://i.pravatar.cc/150?u=zhengting", role: "运营" },
      { id: "u11", name: "黄磊", avatar: "https://i.pravatar.cc/150?u=huanglei", role: "算法" },
    ],
    projects: [
      { id: "p4", name: "TalkCoach", desc: "模拟真实面试场景的 AI 语音陪练助手", stage: "Demo" },
    ],
    sponsors: hackathonSponsors["Hackathon China"],
    computeSponsors: computeSponsors.slice(0, 8),
    venueSponsors: [venueSponsors[3]],
    prizeSponsors: prizeSponsors.slice(0, 4),
    mediaSponsors: mediaSponsors.slice(0, 6),
    toolSponsors: toolSponsors.slice(0, 6),
  },
];

const stageConfig: Record<string, { progress: number; color: string; bgColor: string; emoji: string }> = {
  Idea: { progress: 33, color: "bg-zinc-400", bgColor: "bg-zinc-100", emoji: "💡" },
  Demo: { progress: 66, color: "bg-amber-500", bgColor: "bg-amber-100", emoji: "🔧" },
  已上线: { progress: 100, color: "bg-emerald-500", bgColor: "bg-emerald-100", emoji: "🚀" },
};

type DetailView = 
  | { type: "project"; data: ProjectData }
  | { type: "hackathon"; data: HackathonData }
  | null;

// Ranking data based on projects
const createRankingData = (projects: ProjectData[]) => {
  return projects.map((p, idx) => ({
    id: p.id,
    title: p.title,
    hackathon: p.hackathon,
    scoreTotal: 150 - idx * 20 + Math.floor(Math.random() * 30),
    likeCount: 100 + Math.floor(Math.random() * 80),
    dislikeCount: 10 + Math.floor(Math.random() * 15),
    stage: p.stage,
    coverUrl: p.cover,
    description: p.desc,
    team: p.members.map(m => m.name),
    tags: p.tags,
  }));
};

const mockRankingData = createRankingData(mockProjects);

// Project track/category filters
const trackFilters = [
  { id: "all", label: "全部", keywords: [] },
  { id: "ai", label: "AI创作", keywords: ["AI", "生成", "视频", "分析", "LLM"] },
  { id: "pet", label: "宠物", keywords: ["宠物", "宠"] },
  { id: "social", label: "社会公益", keywords: ["适老", "碳", "社区", "环保"] },
];

function matchesTrackFilter(project: ProjectData, filterId: string): boolean {
  if (filterId === "all") return true;
  const filter = trackFilters.find(f => f.id === filterId);
  if (!filter) return true;
  
  const projectText = `${project.title} ${project.desc} ${project.tags.join(" ")}`;
  return filter.keywords.some(keyword => projectText.includes(keyword));
}

export default function ProjectsPage() {
  const [selectedTrack, setSelectedTrack] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exiting, setExiting] = useState<{ index: number; direction: number } | null>(null);
  const [detailView, setDetailView] = useState<DetailView>(null);
  const [showRanking, setShowRanking] = useState(false);
  
  // Filter projects by selected track
  const filteredProjects = useMemo(() => 
    mockProjects.filter(p => matchesTrackFilter(p, selectedTrack)),
    [selectedTrack]
  );
  
  // Reset index when filter changes
  const handleTrackChange = (trackId: string) => {
    setSelectedTrack(trackId);
    setCurrentIndex(0);
    setShowRanking(false);
    setExiting(null);
  };

  const handleSwipe = (direction: number) => {
    if (exiting) return;
    // Check if this is the last card
    if (currentIndex >= mockProjects.length - 1) {
      // Last card - transition directly to ranking view
      setExiting({ index: currentIndex, direction });
      setTimeout(() => {
        setExiting(null);
        setCurrentIndex((i) => i + 1);
      }, 300);
      return;
    }
    setExiting({ index: currentIndex, direction });
    setTimeout(() => {
      setExiting(null);
      setCurrentIndex((i) => i + 1);
    }, 300);
  };

  const handleCardTap = (project: ProjectData) => {
    setDetailView({ type: "project", data: project });
  };

  const handleHackathonClick = (hackathonName: string) => {
    const hackathon = hackathonsData.find(h => h.name === hackathonName);
    if (hackathon) {
      setDetailView({ type: "hackathon", data: hackathon });
    }
  };

  const handleProjectClick = (projectId: string) => {
    const project = mockProjects.find(p => p.id === projectId);
    if (project) {
      setDetailView({ type: "project", data: project });
    }
  };

  const remaining = filteredProjects.slice(currentIndex);
  const isFinished = remaining.length === 0;

  // Ranking view component
  const RankingView = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });
    const [scale, setScale] = useState(1);
    const [selectedProject, setSelectedProject] = useState<typeof mockRankingData[0] | null>(null);

    useEffect(() => {
      const updateDimensions = () => {
        if (containerRef.current) {
          setDimensions({
            width: containerRef.current.offsetWidth,
            height: containerRef.current.offsetHeight,
          });
        }
      };
      updateDimensions();
      window.addEventListener("resize", updateDimensions);
      return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    const stageColors: Record<string, { bg: string; text: string; border: string }> = {
      Idea: { bg: "bg-zinc-500", text: "text-white", border: "border-zinc-400" },
      Demo: { bg: "bg-amber-500", text: "text-white", border: "border-amber-400" },
      已上线: { bg: "bg-emerald-500", text: "text-white", border: "border-emerald-400" },
    };

    const sortedData = [...mockRankingData].sort((a, b) => b.scoreTotal - a.scoreTotal);

    const positionedNodes = useMemo(() => {
      if (dimensions.width === 0 || dimensions.height === 0) return [];
      
      const centerX = dimensions.width / 2;
      const centerY = dimensions.height / 2;
      const maxScore = Math.max(...sortedData.map(p => p.scoreTotal));
      const minScore = Math.min(...sortedData.map(p => p.scoreTotal));
      
      const getRadius = (score: number) => {
        const normalized = (score - minScore) / (maxScore - minScore || 1);
        return 25 + normalized * 45;
      };

      const nodes: (typeof sortedData[0] & { x: number; y: number; radius: number })[] = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const baseSpacing = 85;
      
      sortedData.forEach((project, index) => {
        const radius = getRadius(project.scoreTotal);
        
        if (index === 0) {
          nodes.push({ ...project, x: centerX, y: centerY, radius });
        } else {
          const angle = index * goldenAngle;
          const distance = baseSpacing * Math.sqrt(index) + radius;
          nodes.push({
            ...project,
            x: centerX + distance * Math.cos(angle),
            y: centerY + distance * Math.sin(angle),
            radius,
          });
        }
      });

      // Collision resolution
      for (let iteration = 0; iteration < 50; iteration++) {
        let moved = false;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[j].x - nodes[i].x;
            const dy = nodes[j].y - nodes[i].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const minDist = nodes[i].radius + nodes[j].radius + 12;
            
            if (distance < minDist && distance > 0) {
              const overlap = (minDist - distance) / 2;
              const nx = dx / distance;
              const ny = dy / distance;
              
              nodes[i].x -= nx * overlap * 0.5;
              nodes[i].y -= ny * overlap * 0.5;
              nodes[j].x += nx * overlap * 0.5;
              nodes[j].y += ny * overlap * 0.5;
              moved = true;
            }
          }
        }
        if (!moved) break;
      }

      return nodes;
    }, [dimensions, sortedData]);

    const handlePointerDown = (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest(".project-node")) return;
      setIsDragging(true);
      setStartPos({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    };

    const handlePointerMove = (e: React.PointerEvent) => {
      if (!isDragging) return;
      setOffset({
        x: e.clientX - startPos.x,
        y: e.clientY - startPos.y,
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    const handleZoom = (delta: number) => {
      setScale(prev => Math.max(0.5, Math.min(2, prev + delta)));
    };

    return (
      <div className="absolute inset-0 z-50 flex flex-col bg-zinc-50">
        {/* Ranking Header */}
        <div className="px-4 py-3 border-b border-zinc-200 bg-white">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
              <span>🏆</span> 项目星图
            </h2>
            <button
              onClick={() => {
                setShowRanking(false);
                setCurrentIndex(0);
              }}
              className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm text-zinc-600 hover:bg-zinc-200"
            >
              重新浏览
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 bg-white/80 px-4 py-2 text-xs text-zinc-500 border-b border-zinc-100">
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-full bg-amber-500"></span> Demo
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-full bg-emerald-500"></span> 已上线
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-full bg-zinc-400"></span> Idea
          </span>
          <span className="ml-auto text-zinc-400">圆圈越大 = 评分越高</span>
        </div>

        {/* Graph Canvas */}
        <div
          ref={containerRef}
          className="relative flex-1 overflow-hidden touch-none bg-zinc-50"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Background Grid */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle, #d4d4d8 1px, transparent 1px)`,
              backgroundSize: "30px 30px",
            }}
          />

          {/* Nodes Container */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: "center center",
              transition: isDragging ? "none" : "transform 0.1s ease-out",
            }}
          >
            {/* Connection lines */}
            {positionedNodes.length > 1 && (
              <svg className="absolute inset-0 h-full w-full pointer-events-none">
                {positionedNodes.slice(1, 8).map((node) => (
                  <line
                    key={`line-${node.id}`}
                    x1={positionedNodes[0].x}
                    y1={positionedNodes[0].y}
                    x2={node.x}
                    y2={node.y}
                    stroke="#d4d4d8"
                    strokeWidth={1}
                    strokeOpacity={0.3}
                    strokeDasharray="4,4"
                  />
                ))}
              </svg>
            )}

            {/* Project Nodes */}
            <AnimatePresence>
              {positionedNodes.map((node, index) => {
                const stageStyle = stageColors[node.stage] || stageColors.Idea;
                const isTop3 = index < 3;
                
                return (
                  <motion.div
                    key={node.id}
                    className="project-node absolute cursor-pointer"
                    style={{
                      left: node.x - node.radius,
                      top: node.y - node.radius,
                      width: node.radius * 2,
                      height: node.radius * 2,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ 
                      delay: index * 0.03,
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    onClick={() => setSelectedProject(node)}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className={`relative h-full w-full rounded-full border-2 ${stageStyle.border} ${stageStyle.bg} overflow-hidden shadow-lg`}
                      style={{
                        boxShadow: isTop3 
                          ? `0 0 20px ${stageStyle.bg.includes("amber") ? "rgba(245,158,11,0.4)" : stageStyle.bg.includes("emerald") ? "rgba(16,185,129,0.4)" : "rgba(113,113,122,0.4)"}`
                          : undefined,
                      }}
                    >
                      <img
                        src={node.coverUrl}
                        alt={node.title}
                        className="h-full w-full object-cover opacity-80"
                      />
                      
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-1">
                        <span 
                          className="text-center font-semibold text-white drop-shadow-lg"
                          style={{ 
                            fontSize: Math.max(10, node.radius * 0.28),
                            lineHeight: 1.2,
                          }}
                        >
                          {node.title}
                        </span>
                        {node.radius > 35 && (
                          <span 
                            className="mt-0.5 text-white/70"
                            style={{ fontSize: Math.max(8, node.radius * 0.18) }}
                          >
                            {node.scoreTotal}分
                          </span>
                        )}
                      </div>

                      {isTop3 && (
                        <div 
                          className={`absolute -top-1 -right-1 flex items-center justify-center rounded-full text-white font-bold shadow ${
                            index === 0 ? "bg-gradient-to-br from-amber-400 to-amber-600" :
                            index === 1 ? "bg-gradient-to-br from-zinc-300 to-zinc-500" :
                            "bg-gradient-to-br from-amber-600 to-amber-800"
                          }`}
                          style={{
                            width: Math.max(18, node.radius * 0.4),
                            height: Math.max(18, node.radius * 0.4),
                            fontSize: Math.max(10, node.radius * 0.22),
                          }}
                        >
                          {index + 1}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Zoom Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <button
              onClick={() => handleZoom(0.2)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-700 shadow-lg border border-zinc-200 active:bg-zinc-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button
              onClick={() => handleZoom(-0.2)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-700 shadow-lg border border-zinc-200 active:bg-zinc-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M5 12h14" />
              </svg>
            </button>
            <button
              onClick={() => {
                setOffset({ x: 0, y: 0 });
                setScale(1);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-700 shadow-lg border border-zinc-200 active:bg-zinc-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
            </button>
          </div>

          {/* Project Count */}
          <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs text-zinc-600 border border-zinc-200 shadow-sm">
            共 {positionedNodes.length} 个项目
          </div>
        </div>

        {/* Project Detail Modal in Ranking */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="w-full max-w-lg rounded-t-3xl bg-zinc-900 p-6"
                style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 24px)" }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-zinc-700" />

                <div className="flex items-start gap-4">
                  <img
                    src={selectedProject.coverUrl}
                    alt={selectedProject.title}
                    className="h-20 w-20 rounded-2xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-white">{selectedProject.title}</h2>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${stageColors[selectedProject.stage]?.bg} ${stageColors[selectedProject.stage]?.text}`}>
                        {selectedProject.stage}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">{selectedProject.hackathon}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <span className="text-2xl font-bold text-rose-500">{selectedProject.scoreTotal}</span>
                      <span className="text-zinc-500">分</span>
                      <span className="text-sm text-zinc-500">❤️ {selectedProject.likeCount}</span>
                      <span className="text-sm text-zinc-500">👎 {selectedProject.dislikeCount}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2.5 py-1 text-xs bg-zinc-700 text-zinc-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-medium text-zinc-500 mb-2">团队成员</h3>
                  <div className="flex items-center gap-2">
                    {selectedProject.team.map((member) => (
                      <div
                        key={member}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-purple-500 text-xs font-medium text-white"
                      >
                        {member[0]}
                      </div>
                    ))}
                    <span className="text-xs text-zinc-500 ml-1">
                      {selectedProject.team.join(", ")}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 rounded-xl bg-zinc-800 py-3 text-sm font-medium text-zinc-300"
                  >
                    关闭
                  </button>
                  <button className="flex-1 rounded-xl bg-rose-500 py-3 text-sm font-medium text-white">
                    查看详情
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col bg-zinc-50">
      <header
        className="border-b border-zinc-200 bg-white/90 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)" }}
      >
        <div className="flex items-center justify-between px-4 pb-2">
          <h1 className="text-lg font-semibold text-zinc-900">项目</h1>
          <p className="text-sm text-zinc-500">
            {isFinished ? "暂无更多" : `${currentIndex + 1} / ${filteredProjects.length}`}
          </p>
        </div>
        
        {/* Track Filter Tags */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
          {trackFilters.map((track) => (
            <button
              key={track.id}
              onClick={() => handleTrackChange(track.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedTrack === track.id
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {track.label}
            </button>
          ))}
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6">
        {showRanking || isFinished ? (
          <RankingView />
        ) : remaining.length > 0 ? (
          <>
            {remaining
              .slice(0, 3)
              .reverse()
              .map((project, reverseIdx) => {
                const idx = remaining.length <= 3 ? remaining.length - 1 - reverseIdx : 2 - reverseIdx;
                const isTop = idx === 0;
                const exitData = exiting && exiting.index === currentIndex ? exiting : null;

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isTop={isTop}
                    stackIndex={idx}
                    exiting={isTop ? exitData : null}
                    onSwipe={handleSwipe}
                    onTap={() => handleCardTap(project)}
                    onHackathonClick={handleHackathonClick}
                    sponsors={hackathonSponsors[project.hackathon] || []}
                  />
                );
              })}
          </>
        ) : null}
      </main>

      {!isFinished && (
        <footer className="flex shrink-0 items-center justify-center gap-8 px-4 pb-4">
          <button
            onClick={() => handleSwipe(-1)}
            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-zinc-300 bg-white text-zinc-500 shadow-sm active:bg-zinc-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <button
            onClick={() => handleSwipe(1)}
            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-rose-400 bg-rose-500 text-white shadow-sm active:bg-rose-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </footer>
      )}

      {/* Detail Views */}
      <AnimatePresence>
        {detailView?.type === "project" && (
          <ProjectDetail
            project={detailView.data}
            onClose={() => setDetailView(null)}
            onHackathonClick={handleHackathonClick}
            onUserClick={(userId) => {
              console.log("View user:", userId);
            }}
            onApplyToJoin={(projectId, message, skills) => {
              console.log("Apply to join:", projectId, message, skills);
              // TODO: Call backend API to submit application
            }}
          />
        )}
        {detailView?.type === "hackathon" && (
          <HackathonDetail
            hackathon={detailView.data}
            onClose={() => setDetailView(null)}
            onProjectClick={handleProjectClick}
            onUserClick={(userId) => {
              console.log("View user:", userId);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({
  project,
  isTop,
  stackIndex,
  exiting,
  onSwipe,
  onTap,
  onHackathonClick,
  sponsors,
}: {
  project: ProjectData;
  isTop: boolean;
  stackIndex: number;
  exiting: { index: number; direction: number } | null;
  onSwipe: (dir: number) => void;
  onTap: () => void;
  onHackathonClick: (name: string) => void;
  sponsors: Sponsor[];
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);
  const [isDragging, setIsDragging] = useState(false);
  const [showSponsors, setShowSponsors] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const playPromiseRef = React.useRef<Promise<void> | null>(null);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    setIsDragging(false);
    if (Math.abs(info.offset.x) > 120) {
      onSwipe(info.offset.x > 0 ? 1 : -1);
    } else {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
    }
  };

  const handleTap = () => {
    if (!isDragging) {
      onTap();
    }
  };

  const handleHackathonTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowSponsors(prev => !prev);
  };

  const handleHackathonDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onHackathonClick(project.hackathon);
  };

  const scale = 1 - stackIndex * 0.04;
  const yOffset = stackIndex * 10;

  useEffect(() => {
    if (exiting) {
      // Pause video when card is swiped away - wait for play promise to resolve first
      if (videoRef.current && isVideoPlaying) {
        const pauseVideo = () => {
          if (videoRef.current) {
            videoRef.current.pause();
            setIsVideoPlaying(false);
          }
        };
        // Wait for any pending play() promise before pausing to avoid race condition
        if (playPromiseRef.current) {
          playPromiseRef.current.then(pauseVideo).catch(() => {});
          playPromiseRef.current = null;
        } else {
          pauseVideo();
        }
      }
      animate(x, exiting.direction * 400, { duration: 0.25 });
    }
  }, [exiting, isVideoPlaying]);

  // Cleanup: pause video when component unmounts
  useEffect(() => {
    return () => {
      // Wait for any pending play() promise before pausing
      if (playPromiseRef.current) {
        playPromiseRef.current.then(() => {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }).catch(() => {});
      } else if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  // Close sponsors when clicking outside
  useEffect(() => {
    if (showSponsors) {
      const timer = setTimeout(() => setShowSponsors(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showSponsors]);

  return (
    <motion.div
      className="absolute h-[70%] w-full max-w-sm cursor-pointer overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        scale,
        y: yOffset,
        zIndex: 10 - stackIndex,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={isTop ? handleDragStart : undefined}
      onDragEnd={isTop ? handleDragEnd : undefined}
      onClick={isTop ? handleTap : undefined}
    >
      {/* Video/Cover Media Section */}
      <div className="relative h-1/2 w-full overflow-hidden bg-zinc-900">
        {project.videoUrl ? (
          <>
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.cover}
              className="h-full w-full object-cover"
              loop
              muted
              playsInline
              onClick={(e) => {
                e.stopPropagation();
                if (videoRef.current) {
                  if (isVideoPlaying) {
                    // Wait for any pending play() promise before pausing
                    if (playPromiseRef.current) {
                      playPromiseRef.current.then(() => {
                        if (videoRef.current) {
                          videoRef.current.pause();
                        }
                      }).catch(() => {});
                      playPromiseRef.current = null;
                    } else {
                      videoRef.current.pause();
                    }
                    setIsVideoPlaying(false);
                  } else {
                    // Store play promise to handle race conditions
                    playPromiseRef.current = videoRef.current.play();
                    playPromiseRef.current.catch(() => {
                      // Ignore AbortError when play() is interrupted by pause()
                    });
                    setIsVideoPlaying(true);
                  }
                }
              }}
            />
            {/* Video Controls Overlay */}
            <div 
              className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity ${isVideoPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
              onClick={(e) => {
                e.stopPropagation();
                if (videoRef.current) {
                  if (isVideoPlaying) {
                    // Wait for any pending play() promise before pausing
                    if (playPromiseRef.current) {
                      playPromiseRef.current.then(() => {
                        if (videoRef.current) {
                          videoRef.current.pause();
                        }
                      }).catch(() => {});
                      playPromiseRef.current = null;
                    } else {
                      videoRef.current.pause();
                    }
                    setIsVideoPlaying(false);
                  } else {
                    // Store play promise to handle race conditions
                    playPromiseRef.current = videoRef.current.play();
                    playPromiseRef.current.catch(() => {
                      // Ignore AbortError when play() is interrupted by pause()
                    });
                    setIsVideoPlaying(true);
                  }
                }
              }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg">
                {isVideoPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-zinc-800">
                    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0A.75.75 0 0115 4.5h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75V5.25z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-zinc-800 ml-1">
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            {/* Video Controls Bottom Bar */}
            <div className="absolute bottom-2 right-2 flex items-center gap-2">
              {/* Fullscreen Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (videoRef.current) {
                    if (document.fullscreenElement) {
                      document.exitFullscreen();
                    } else {
                      videoRef.current.requestFullscreen().catch(() => {});
                    }
                  }
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3"/>
                  <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
                </svg>
              </button>
              {/* Video Badge */}
              <div className="flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px] text-white">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                  <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                </svg>
                Demo
              </div>
            </div>
          </>
        ) : (
          <img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
        )}
      </div>

      {isTop && (
        <>
          <motion.div
            className="pointer-events-none absolute left-4 top-4 rounded-lg border-2 border-rose-500 bg-white/90 px-3 py-1 text-lg font-bold uppercase text-rose-500"
            style={{ opacity: likeOpacity, rotate: -12 }}
          >
            LIKE
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-4 top-4 rounded-lg border-2 border-zinc-400 bg-white/90 px-3 py-1 text-lg font-bold uppercase text-zinc-500"
            style={{ opacity: nopeOpacity, rotate: 12 }}
          >
            NOPE
          </motion.div>
        </>
      )}

      <div className="flex h-1/2 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-zinc-900">{project.title}</h3>
          </div>
          
          {/* Stage Progress Bar */}
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">{stageConfig[project.stage]?.emoji || "💡"}</span>
              <div className={`h-1.5 flex-1 rounded-full ${stageConfig[project.stage]?.bgColor || "bg-zinc-100"} overflow-hidden`}>
                <div
                  className={`h-full rounded-full ${stageConfig[project.stage]?.color || "bg-zinc-400"} transition-all`}
                  style={{ width: `${stageConfig[project.stage]?.progress || 33}%` }}
                />
              </div>
              <span className="text-xs font-medium text-zinc-500">{project.stage}</span>
            </div>
          </div>
          
          <p className="mt-2 line-clamp-1 text-sm text-zinc-500">{project.desc}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs text-zinc-600">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        {/* Hackathon with Sponsor Popup */}
        <div className="relative">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <button
              onClick={handleHackathonTap}
              onDoubleClick={handleHackathonDoubleClick}
              className="flex items-center gap-1 rounded-lg px-2 py-1 -ml-2 transition hover:bg-rose-50 hover:text-rose-500 active:bg-rose-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
                <path d="M8 21h8"/><path d="M12 15V3"/>
              </svg>
              {project.hackathon}
              {sponsors.length > 0 && (
                <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-100 text-[10px] text-rose-600">
                  {sponsors.length}
                </span>
              )}
            </button>
            <span>{project.members.length} 成员</span>
          </div>

          {/* Sponsors Popup */}
          <AnimatePresence>
            {showSponsors && sponsors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-full left-0 right-0 mb-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">赞助商</p>
                  <button
                    onClick={() => onHackathonClick(project.hackathon)}
                    className="text-[10px] text-rose-500 hover:underline"
                  >
                    查看详情 →
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {sponsors.map((sponsor) => (
                    <a
                      key={sponsor.id}
                      href={sponsor.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {sponsor.logoUrl ? (
                        <img
                          src={sponsor.logoUrl}
                          alt={sponsor.name}
                          className="h-8 w-auto object-contain opacity-80 transition group-hover:opacity-100"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-xs font-bold text-zinc-600">
                          {sponsor.name.charAt(0)}
                        </div>
                      )}
                      <span className={`text-[10px] ${
                        sponsor.hackathonTier === "platinum" ? "text-slate-600 font-medium" :
                        sponsor.hackathonTier === "gold" ? "text-amber-600" :
                        "text-zinc-500"
                      }`}>
                        {sponsor.name}
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tap hint for top card */}
      {isTop && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full bg-zinc-900/70 px-3 py-1 text-xs text-white/80">
          点击查看详情
        </div>
      )}
    </motion.div>
  );
}
