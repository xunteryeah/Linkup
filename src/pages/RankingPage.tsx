import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stageColors: Record<string, { bg: string; text: string; border: string }> = {
  Idea: { bg: "bg-zinc-500", text: "text-white", border: "border-zinc-400" },
  Demo: { bg: "bg-amber-500", text: "text-white", border: "border-amber-400" },
  已上线: { bg: "bg-emerald-500", text: "text-white", border: "border-emerald-400" },
};

// Tag colors for visual distinction
const tagColors: Record<string, { bg: string; text: string }> = {
  AI: { bg: "bg-purple-500/20", text: "text-purple-300" },
  Web3: { bg: "bg-orange-500/20", text: "text-orange-300" },
  区块链: { bg: "bg-orange-500/20", text: "text-orange-300" },
  教育: { bg: "bg-blue-500/20", text: "text-blue-300" },
  健康: { bg: "bg-rose-500/20", text: "text-rose-300" },
  医疗: { bg: "bg-rose-500/20", text: "text-rose-300" },
  心理: { bg: "bg-rose-500/20", text: "text-rose-300" },
  环保: { bg: "bg-green-500/20", text: "text-green-300" },
  社会公益: { bg: "bg-teal-500/20", text: "text-teal-300" },
  社区: { bg: "bg-cyan-500/20", text: "text-cyan-300" },
  生产力: { bg: "bg-indigo-500/20", text: "text-indigo-300" },
  笔记: { bg: "bg-indigo-500/20", text: "text-indigo-300" },
  语音: { bg: "bg-violet-500/20", text: "text-violet-300" },
  音乐: { bg: "bg-violet-500/20", text: "text-violet-300" },
  游戏: { bg: "bg-pink-500/20", text: "text-pink-300" },
  艺术: { bg: "bg-fuchsia-500/20", text: "text-fuchsia-300" },
  图像: { bg: "bg-fuchsia-500/20", text: "text-fuchsia-300" },
  旅游: { bg: "bg-sky-500/20", text: "text-sky-300" },
  出行: { bg: "bg-sky-500/20", text: "text-sky-300" },
  美食: { bg: "bg-amber-500/20", text: "text-amber-300" },
  生活: { bg: "bg-lime-500/20", text: "text-lime-300" },
  宠物: { bg: "bg-yellow-500/20", text: "text-yellow-300" },
  开发工具: { bg: "bg-slate-500/20", text: "text-slate-300" },
  工具: { bg: "bg-slate-500/20", text: "text-slate-300" },
  O2O: { bg: "bg-emerald-500/20", text: "text-emerald-300" },
  P2P: { bg: "bg-emerald-500/20", text: "text-emerald-300" },
  DeFi: { bg: "bg-orange-500/20", text: "text-orange-300" },
  NFT: { bg: "bg-orange-500/20", text: "text-orange-300" },
  养老: { bg: "bg-teal-500/20", text: "text-teal-300" },
  学习: { bg: "bg-blue-500/20", text: "text-blue-300" },
  招聘: { bg: "bg-cyan-500/20", text: "text-cyan-300" },
  职业: { bg: "bg-cyan-500/20", text: "text-cyan-300" },
  创意: { bg: "bg-fuchsia-500/20", text: "text-fuchsia-300" },
  游戏化: { bg: "bg-pink-500/20", text: "text-pink-300" },
};

const getTagColor = (tag: string) => {
  return tagColors[tag] || { bg: "bg-zinc-500/20", text: "text-zinc-300" };
};

// Extended mock ranking data - 20+ projects
const mockRankingData = [
  {
    id: "p1",
    title: "MindFocus",
    hackathon: "X-Hackathon 2025",
    scoreTotal: 156,
    likeCount: 180,
    dislikeCount: 24,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop",
    description: "AI驱动的专注力训练应用，帮助用户提高工作效率",
    team: ["Alice", "Bob", "Carol"],
    tags: ["AI", "生产力", "健康"],
  },
  {
    id: "p2",
    title: "SeniorLink",
    hackathon: "DoraHacks",
    scoreTotal: 142,
    likeCount: 165,
    dislikeCount: 23,
    stage: "已上线",
    coverUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop",
    description: "连接老年人与志愿者的社区服务平台",
    team: ["David", "Eva"],
    tags: ["社会公益", "社区", "养老"],
  },
  {
    id: "p3",
    title: "TalkCoach",
    hackathon: "Hackathon China",
    scoreTotal: 128,
    likeCount: 145,
    dislikeCount: 17,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop",
    description: "AI语音教练，实时分析演讲表现并提供反馈",
    team: ["Frank", "Grace", "Henry"],
    tags: ["AI", "教育", "语音"],
  },
  {
    id: "p4",
    title: "EcoTrack",
    hackathon: "ETH Beijing",
    scoreTotal: 115,
    likeCount: 130,
    dislikeCount: 15,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=200&h=200&fit=crop",
    description: "区块链碳足迹追踪系统",
    team: ["Ivy", "Jack"],
    tags: ["Web3", "环保", "区块链"],
  },
  {
    id: "p5",
    title: "SmartNote",
    hackathon: "AI Builder",
    scoreTotal: 98,
    likeCount: 112,
    dislikeCount: 14,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=200&h=200&fit=crop",
    description: "智能笔记助手，自动整理和总结会议内容",
    team: ["Kate", "Leo", "Mia"],
    tags: ["AI", "生产力", "笔记"],
  },
  {
    id: "p6",
    title: "FoodRescue",
    hackathon: "X-Hackathon 2025",
    scoreTotal: 89,
    likeCount: 102,
    dislikeCount: 13,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop",
    description: "减少食物浪费的餐厅-公益配对平台",
    team: ["Nina", "Oscar"],
    tags: ["社会公益", "环保", "O2O"],
  },
  {
    id: "p7",
    title: "CodeMentor",
    hackathon: "DoraHacks",
    scoreTotal: 82,
    likeCount: 95,
    dislikeCount: 13,
    stage: "已上线",
    coverUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200&h=200&fit=crop",
    description: "AI编程导师，实时代码审查和建议",
    team: ["Peter", "Quinn", "Rose"],
    tags: ["AI", "教育", "开发工具"],
  },
  {
    id: "p8",
    title: "MoodPal",
    hackathon: "Hackathon China",
    scoreTotal: 76,
    likeCount: 88,
    dislikeCount: 12,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=200&h=200&fit=crop",
    description: "情绪追踪与心理健康支持应用",
    team: ["Sam", "Tina"],
    tags: ["健康", "AI", "心理"],
  },
  {
    id: "p9",
    title: "LocalGuide",
    hackathon: "ETH Beijing",
    scoreTotal: 71,
    likeCount: 82,
    dislikeCount: 11,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=200&h=200&fit=crop",
    description: "基于NFT的本地导游经验分享平台",
    team: ["Uma", "Victor", "Wendy"],
    tags: ["Web3", "旅游", "NFT"],
  },
  {
    id: "p10",
    title: "GreenCommute",
    hackathon: "AI Builder",
    scoreTotal: 65,
    likeCount: 75,
    dislikeCount: 10,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop",
    description: "绿色出行路线规划与碳积分奖励",
    team: ["Xavier", "Yuki"],
    tags: ["环保", "出行", "游戏化"],
  },
  {
    id: "p11",
    title: "SkillSwap",
    hackathon: "X-Hackathon 2025",
    scoreTotal: 58,
    likeCount: 68,
    dislikeCount: 10,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&h=200&fit=crop",
    description: "技能互换社区，以教换学",
    team: ["Zack", "Amy"],
    tags: ["教育", "社区", "P2P"],
  },
  {
    id: "p12",
    title: "PetConnect",
    hackathon: "DoraHacks",
    scoreTotal: 52,
    likeCount: 62,
    dislikeCount: 10,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop",
    description: "宠物社交与服务一站式平台",
    team: ["Ben", "Cindy", "Dan"],
    tags: ["宠物", "社交", "O2O"],
  },
  {
    id: "p13",
    title: "StudyBuddy",
    hackathon: "Hackathon China",
    scoreTotal: 47,
    likeCount: 56,
    dislikeCount: 9,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&h=200&fit=crop",
    description: "AI学习伙伴，个性化学习计划生成",
    team: ["Emma", "Felix"],
    tags: ["AI", "教育", "学习"],
  },
  {
    id: "p14",
    title: "ArtBlock",
    hackathon: "ETH Beijing",
    scoreTotal: 43,
    likeCount: 52,
    dislikeCount: 9,
    stage: "已上线",
    coverUrl: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=200&h=200&fit=crop",
    description: "艺术品NFT铸造与交易平台",
    team: ["Gina", "Hugo", "Iris"],
    tags: ["Web3", "艺术", "NFT"],
  },
  {
    id: "p15",
    title: "HealthTrack",
    hackathon: "AI Builder",
    scoreTotal: 39,
    likeCount: 47,
    dislikeCount: 8,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=200&fit=crop",
    description: "AI健康监测与预警系统",
    team: ["Jake", "Kim"],
    tags: ["AI", "健康", "医疗"],
  },
  {
    id: "p16",
    title: "VoiceNote",
    hackathon: "X-Hackathon 2025",
    scoreTotal: 35,
    likeCount: 42,
    dislikeCount: 7,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200&h=200&fit=crop",
    description: "语音转文字智能笔记应用",
    team: ["Luna", "Max", "Nancy"],
    tags: ["AI", "语音", "笔记"],
  },
  {
    id: "p17",
    title: "GameFi Hub",
    hackathon: "DoraHacks",
    scoreTotal: 32,
    likeCount: 39,
    dislikeCount: 7,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&h=200&fit=crop",
    description: "GameFi项目聚合与收益分析平台",
    team: ["Owen", "Penny"],
    tags: ["Web3", "游戏", "DeFi"],
  },
  {
    id: "p18",
    title: "CookAI",
    hackathon: "Hackathon China",
    scoreTotal: 28,
    likeCount: 34,
    dislikeCount: 6,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop",
    description: "AI菜谱推荐，基于冰箱食材",
    team: ["Quinn", "Rita", "Steve"],
    tags: ["AI", "美食", "生活"],
  },
  {
    id: "p19",
    title: "TreePlant",
    hackathon: "ETH Beijing",
    scoreTotal: 25,
    likeCount: 30,
    dislikeCount: 5,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=200&h=200&fit=crop",
    description: "植树公益NFT，每棵树都可追溯",
    team: ["Tom", "Uma"],
    tags: ["Web3", "环保", "NFT"],
  },
  {
    id: "p20",
    title: "MusicGen",
    hackathon: "AI Builder",
    scoreTotal: 22,
    likeCount: 27,
    dislikeCount: 5,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop",
    description: "AI音乐生成器，定制个人专属BGM",
    team: ["Vera", "Will", "Xena"],
    tags: ["AI", "音乐", "创意"],
  },
  {
    id: "p21",
    title: "JobMatch",
    hackathon: "X-Hackathon 2025",
    scoreTotal: 19,
    likeCount: 24,
    dislikeCount: 5,
    stage: "Idea",
    coverUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&h=200&fit=crop",
    description: "AI简历优化与职位匹配",
    team: ["Yolanda", "Zoe"],
    tags: ["AI", "招聘", "职业"],
  },
  {
    id: "p22",
    title: "PhotoFix",
    hackathon: "DoraHacks",
    scoreTotal: 16,
    likeCount: 20,
    dislikeCount: 4,
    stage: "Demo",
    coverUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=200&fit=crop",
    description: "AI照片修复与增强工具",
    team: ["Adam", "Bella"],
    tags: ["AI", "图像", "工具"],
  },
];

const hackathons = [
  { id: "all", name: "全站排行" },
  { id: "h1", name: "X-Hackathon 2025" },
  { id: "h2", name: "DoraHacks" },
  { id: "h3", name: "ETH Beijing" },
  { id: "h4", name: "Hackathon China" },
  { id: "h5", name: "AI Builder" },
];

interface ProjectNode {
  id: string;
  title: string;
  hackathon: string;
  scoreTotal: number;
  likeCount: number;
  dislikeCount: number;
  stage: string;
  coverUrl: string;
  description: string;
  team: string[];
  tags: string[];
  x: number;
  y: number;
  radius: number;
}

export default function RankingPage() {
  const [selectedHackathon, setSelectedHackathon] = useState("all");
  const [selectedProject, setSelectedProject] = useState<ProjectNode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);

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

  const filteredData = selectedHackathon === "all"
    ? mockRankingData
    : mockRankingData.filter(p => {
        const hackathon = hackathons.find(h => h.id === selectedHackathon);
        return hackathon && p.hackathon === hackathon.name;
      });

  // Calculate node positions using force-directed-like layout
  const positionedNodes = useMemo(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return [];
    
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const maxScore = Math.max(...filteredData.map(p => p.scoreTotal));
    const minScore = Math.min(...filteredData.map(p => p.scoreTotal));
    
    // Calculate radius based on score (bigger score = bigger circle)
    const getRadius = (score: number) => {
      const normalized = (score - minScore) / (maxScore - minScore || 1);
      return 25 + normalized * 45; // radius from 25 to 70
    };

    // Position nodes in a spiral pattern from center
    const nodes: ProjectNode[] = [];
    const sortedData = [...filteredData].sort((a, b) => b.scoreTotal - a.scoreTotal);
    
    // Use golden angle for spiral distribution
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const baseSpacing = 85;
    
    sortedData.forEach((project, index) => {
      const radius = getRadius(project.scoreTotal);
      
      if (index === 0) {
        // Top project in center
        nodes.push({
          ...project,
          x: centerX,
          y: centerY,
          radius,
        });
      } else {
        // Spiral outward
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

    // Simple collision resolution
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
  }, [filteredData, dimensions]);

  // Touch/Mouse handlers for panning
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

  // Zoom handlers
  const handleZoom = (delta: number) => {
    setScale(prev => Math.max(0.5, Math.min(2, prev + delta)));
  };

  return (
    <div className="flex h-full flex-col bg-zinc-900">
      <header
        className="border-b border-zinc-800 bg-zinc-900/95 px-4 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
      >
        <h1 className="text-lg font-semibold text-white">🏆 项目星图</h1>
        
        {/* Hackathon Filter */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {hackathons.map((h) => (
            <button
              key={h.id}
              onClick={() => {
                setSelectedHackathon(h.id);
                setOffset({ x: 0, y: 0 });
                setScale(1);
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                selectedHackathon === h.id
                  ? "bg-rose-500 text-white"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>
      </header>

      {/* Legend */}
      <div className="flex items-center gap-4 bg-zinc-900/80 px-4 py-2 text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-amber-500"></span> Demo
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-emerald-500"></span> 已上线
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-zinc-500"></span> Idea
        </span>
        <span className="ml-auto text-zinc-600">圆圈越大 = 评分越高</span>
      </div>

      {/* Graph Canvas */}
      <main
        ref={containerRef}
        className="relative flex-1 overflow-hidden touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Background Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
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
          {/* Connection lines to center (subtle) */}
          {positionedNodes.length > 1 && (
            <svg className="absolute inset-0 h-full w-full pointer-events-none">
              {positionedNodes.slice(1, 8).map((node) => (
                <line
                  key={`line-${node.id}`}
                  x1={positionedNodes[0].x}
                  y1={positionedNodes[0].y}
                  x2={node.x}
                  y2={node.y}
                  stroke="#3f3f46"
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
                    {/* Cover Image */}
                    <img
                      src={node.coverUrl}
                      alt={node.title}
                      className="h-full w-full object-cover opacity-80"
                    />
                    
                    {/* Overlay with title */}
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

                    {/* Rank Badge for top 3 */}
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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-white shadow-lg active:bg-zinc-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <button
            onClick={() => handleZoom(-0.2)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-white shadow-lg active:bg-zinc-700"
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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-white shadow-lg active:bg-zinc-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
          </button>
        </div>

        {/* Project Count */}
        <div className="absolute bottom-4 left-4 rounded-full bg-zinc-800/80 px-3 py-1.5 text-xs text-zinc-400 backdrop-blur">
          共 {positionedNodes.length} 个项目
        </div>
      </main>

      {/* Project Detail Modal */}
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
              {/* Handle */}
              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-zinc-700" />

              {/* Header */}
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

              {/* Description */}
              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => {
                  const color = getTagColor(tag);
                  return (
                    <span
                      key={tag}
                      className={`rounded-full px-2.5 py-1 text-xs ${color.bg} ${color.text}`}
                    >
                      #{tag}
                    </span>
                  );
                })}
              </div>

              {/* Team */}
              <div className="mt-4">
                <h3 className="text-xs font-medium text-zinc-500 mb-2">团队成员</h3>
                <div className="flex items-center gap-2">
                  {selectedProject.team.map((member, i) => (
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

              {/* Action Buttons */}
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
}
