import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LegacyDetail from "../components/LegacyDetail";
import ArchiveForm from "../components/ArchiveForm";

// Types
interface Asset {
  type: string;
  label: string;
  url?: string;
  description?: string;
}

interface Legacy {
  id: string;
  project_name: string;
  track: string;
  hackathon_origin: string;
  survival_days: number;
  highest_achievement?: string;
  failure_reasons: string[];
  fatal_problem: string;
  if_restart: string;
  advice_for_successors: string;
  assets: Asset[];
  allow_inherit: boolean;
  inherit_conditions?: string;
  helpful_count: number;
  view_count: number;
  team_members: { id: string; name: string; avatar: string; role?: string }[];
  created_at: string;
}

// Constants
const FAILURE_REASONS = [
  { id: "team_disbanded", label: "团队解散", icon: "👥" },
  { id: "no_business_model", label: "没找到商业模式", icon: "💰" },
  { id: "tech_bottleneck", label: "技术瓶颈", icon: "🔧" },
  { id: "bad_timing", label: "市场时机不对", icon: "⏰" },
  { id: "out_of_money", label: "资金耗尽", icon: "💸" },
  { id: "beaten_by_competitor", label: "被竞品打败", icon: "⚔️" },
  { id: "lack_of_users", label: "找不到用户", icon: "🔍" },
  { id: "regulation_issue", label: "合规/法律问题", icon: "⚖️" },
  { id: "team_conflict", label: "团队内部冲突", icon: "💢" },
  { id: "lost_interest", label: "失去兴趣", icon: "😴" },
  { id: "other", label: "其他", icon: "📝" },
];

const TRACKS = [
  { id: "all", label: "全部赛道" },
  { id: "ai", label: "AI" },
  { id: "defi", label: "DeFi" },
  { id: "nft", label: "NFT" },
  { id: "dao", label: "DAO" },
  { id: "security", label: "安全" },
  { id: "infra", label: "基础设施" },
  { id: "social", label: "社交" },
  { id: "gaming", label: "游戏" },
  { id: "other", label: "其他" },
];

const ASSET_TYPES = [
  { type: "source_code", label: "源代码", icon: "💻" },
  { type: "design_files", label: "设计稿", icon: "🎨" },
  { type: "user_list", label: "用户列表", icon: "👥" },
  { type: "pitch_deck", label: "路演PPT", icon: "📊" },
  { type: "documents", label: "产品文档", icon: "📄" },
  { type: "domain", label: "域名", icon: "🌐" },
  { type: "social_accounts", label: "社交账号", icon: "📱" },
  { type: "other", label: "其他", icon: "📦" },
];

// Mock Data - Extended to 12 projects
const mockLegacies: Legacy[] = [
  {
    id: "1",
    project_name: "AI 合约审计助手",
    track: "ai",
    hackathon_origin: "ETH Beijing 2024",
    survival_days: 92,
    highest_achievement: "黑客松三等奖",
    failure_reasons: ["team_disbanded", "no_business_model"],
    fatal_problem: "审计公司不敢用AI替代人工，因为要承担法律责任。B端客户决策链太长，我们小团队根本耗不起。",
    if_restart: "会先做开发者工具而不是直接to B，或者找到有审计公司资源的合伙人。",
    advice_for_successors: "这个赛道坑很深，建议先调研清楚审计公司的真实需求和决策流程。",
    assets: [
      { type: "source_code", label: "源代码", description: "完整的智能合约审计引擎代码" },
      { type: "design_files", label: "设计稿", description: "Figma设计稿，包含完整UI" },
      { type: "user_list", label: "用户列表", description: "200个测试用户联系方式" },
    ],
    allow_inherit: true,
    inherit_conditions: "希望继承者能持续维护，不要让代码再次荒废",
    helpful_count: 128,
    view_count: 1892,
    team_members: [
      { id: "u1", name: "小王", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=wang", role: "创始人" },
      { id: "u2", name: "小李", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=li", role: "技术" },
      { id: "u3", name: "小张", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhang", role: "设计" },
    ],
    created_at: "2024-08-15",
  },
  {
    id: "2",
    project_name: "去中心化社交图谱",
    track: "social",
    hackathon_origin: "ETH Denver 2024",
    survival_days: 156,
    highest_achievement: "获得种子轮融资意向",
    failure_reasons: ["out_of_money", "lack_of_users"],
    fatal_problem: "用户增长太慢，投资人不愿意继续投。我们的产品确实有价值，但Web3用户习惯很难改变。",
    if_restart: "会先做一个Web2版本，积累用户后再迁移到Web3。",
    advice_for_successors: "社交产品冷启动是最难的，一定要想好用户从哪里来。",
    assets: [
      { type: "source_code", label: "源代码", description: "基于Lens Protocol的社交图谱SDK" },
      { type: "pitch_deck", label: "路演PPT", description: "获得投资人认可的BP" },
      { type: "documents", label: "产品文档", description: "完整的PRD和技术文档" },
    ],
    allow_inherit: true,
    helpful_count: 89,
    view_count: 1245,
    team_members: [
      { id: "u4", name: "Alex", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", role: "创始人" },
      { id: "u5", name: "Bob", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bob", role: "全栈" },
    ],
    created_at: "2024-06-20",
  },
  {
    id: "3",
    project_name: "NFT 碎片化交易平台",
    track: "nft",
    hackathon_origin: "Solana Hacker House",
    survival_days: 45,
    failure_reasons: ["regulation_issue", "bad_timing"],
    fatal_problem: "SEC对NFT碎片化的态度不明朗，法律风险太大。而且NFT市场整体下行，时机不对。",
    if_restart: "会等监管明确后再做，或者换一个更友好的司法管辖区。",
    advice_for_successors: "这个方向法律风险很高，建议先咨询律师。",
    assets: [
      { type: "source_code", label: "源代码", description: "Solana智能合约代码" },
    ],
    allow_inherit: false,
    helpful_count: 234,
    view_count: 3421,
    team_members: [
      { id: "u6", name: "小陈", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=chen", role: "创始人" },
    ],
    created_at: "2024-09-01",
  },
  {
    id: "4",
    project_name: "DAO 治理分析工具",
    track: "dao",
    hackathon_origin: "ETHGlobal NYC",
    survival_days: 210,
    highest_achievement: "服务过20+个DAO",
    failure_reasons: ["no_business_model", "beaten_by_competitor"],
    fatal_problem: "DAO不愿意为工具付费，我们试过很多商业模式都不行。后来Tally等大平台也做了类似功能。",
    if_restart: "会考虑做一个更垂直的细分市场，或者换一个盈利模式。",
    advice_for_successors: "DAO工具赛道竞争激烈，要想好差异化。",
    assets: [
      { type: "source_code", label: "源代码", description: "开源的DAO分析SDK" },
      { type: "documents", label: "产品文档", description: "DAO治理最佳实践指南" },
      { type: "domain", label: "域名", description: "daolytics.xyz" },
    ],
    allow_inherit: true,
    helpful_count: 156,
    view_count: 2156,
    team_members: [
      { id: "u7", name: "Mike", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike", role: "创始人" },
      { id: "u8", name: "Sarah", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", role: "产品" },
      { id: "u9", name: "Tom", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tom", role: "前端" },
    ],
    created_at: "2024-04-10",
  },
  {
    id: "5",
    project_name: "链上身份聚合器",
    track: "infra",
    hackathon_origin: "ETH Shanghai 2024",
    survival_days: 78,
    failure_reasons: ["tech_bottleneck", "team_conflict"],
    fatal_problem: "跨链身份验证的技术难度比想象的大很多，团队在技术路线上产生了严重分歧。",
    if_restart: "会先做单链版本，验证产品价值后再考虑跨链。团队组建时会更注重价值观一致。",
    advice_for_successors: "跨链项目技术复杂度很高，建议先评估团队技术实力。",
    assets: [
      { type: "source_code", label: "源代码", description: "单链身份聚合器MVP" },
      { type: "design_files", label: "设计稿", description: "完整的产品设计" },
    ],
    allow_inherit: true,
    helpful_count: 67,
    view_count: 987,
    team_members: [
      { id: "u10", name: "小刘", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=liu", role: "创始人" },
      { id: "u11", name: "小赵", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhao", role: "后端" },
    ],
    created_at: "2024-07-25",
  },
  {
    id: "6",
    project_name: "AI 面试官",
    track: "ai",
    hackathon_origin: "Hackathon China 2024",
    survival_days: 120,
    highest_achievement: "2000+用户注册",
    failure_reasons: ["out_of_money", "beaten_by_competitor"],
    fatal_problem: "烧钱太快，API调用成本太高。后来被大厂模仿，他们有钱烧，我们没有。",
    if_restart: "会先验证商业模式再扩张，或者用开源模型降低成本。",
    advice_for_successors: "AI产品的API成本是隐形杀手，一定要算清楚单位经济模型。",
    assets: [
      { type: "source_code", label: "源代码", description: "基于GPT的面试模拟系统" },
      { type: "user_list", label: "用户列表", description: "2000+注册用户邮箱" },
    ],
    allow_inherit: true,
    helpful_count: 89,
    view_count: 1567,
    team_members: [
      { id: "u12", name: "小周", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhou", role: "创始人" },
      { id: "u13", name: "小吴", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=wu", role: "算法" },
    ],
    created_at: "2024-05-18",
  },
  {
    id: "7",
    project_name: "Web3 游戏公会",
    track: "gaming",
    hackathon_origin: "GamFi Summit 2024",
    survival_days: 180,
    highest_achievement: "管理500+玩家",
    failure_reasons: ["bad_timing", "regulation_issue"],
    fatal_problem: "游戏市场熊市，玩家流失严重。各国对GameFi的监管越来越严。",
    if_restart: "会等市场回暖，或者转型做传统游戏社区。",
    advice_for_successors: "GameFi赛道周期性很强，要看准时机入场。",
    assets: [
      { type: "source_code", label: "源代码", description: "公会管理系统代码" },
      { type: "social_accounts", label: "社交账号", description: "5000粉丝的Twitter账号" },
      { type: "documents", label: "产品文档", description: "公会运营手册" },
    ],
    allow_inherit: true,
    inherit_conditions: "希望继承者继续服务现有玩家社区",
    helpful_count: 145,
    view_count: 2134,
    team_members: [
      { id: "u14", name: "GameMaster", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=game", role: "创始人" },
      { id: "u15", name: "小林", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lin", role: "运营" },
      { id: "u16", name: "小孙", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sun", role: "社区" },
    ],
    created_at: "2024-03-22",
  },
  {
    id: "8",
    project_name: "DeFi 聚合器",
    track: "defi",
    hackathon_origin: "ETH Global Paris",
    survival_days: 95,
    highest_achievement: "累计交易量$50万",
    failure_reasons: ["tech_bottleneck", "regulation_issue"],
    fatal_problem: "跨链桥的安全问题太多，被黑客攻击过一次差点团灭。监管压力也越来越大。",
    if_restart: "会专注单链，把安全做到极致。或者干脆做合规的中心化交易所。",
    advice_for_successors: "DeFi的安全审计一定要做，不然一次攻击就全完了。",
    assets: [
      { type: "source_code", label: "源代码", description: "聚合器智能合约（已审计）" },
      { type: "documents", label: "产品文档", description: "安全审计报告" },
    ],
    allow_inherit: true,
    helpful_count: 198,
    view_count: 2890,
    team_members: [
      { id: "u17", name: "DeFiKing", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=defi", role: "创始人" },
    ],
    created_at: "2024-06-05",
  },
  {
    id: "9",
    project_name: "元宇宙会议室",
    track: "social",
    hackathon_origin: "Meta Hackathon",
    survival_days: 60,
    failure_reasons: ["lack_of_users", "lost_interest"],
    fatal_problem: "用户不愿意戴VR头盔开会，体验太重。团队也逐渐失去了对这个方向的信心。",
    if_restart: "会做更轻量级的3D会议室，不需要VR设备也能用。",
    advice_for_successors: "元宇宙现在还太早，用户教育成本很高。",
    assets: [
      { type: "source_code", label: "源代码", description: "Unity VR会议室代码" },
      { type: "design_files", label: "设计稿", description: "3D场景设计资产" },
    ],
    allow_inherit: true,
    helpful_count: 45,
    view_count: 678,
    team_members: [
      { id: "u18", name: "VRDev", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vr", role: "技术" },
      { id: "u19", name: "小马", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ma", role: "3D设计" },
    ],
    created_at: "2024-09-12",
  },
  {
    id: "10",
    project_name: "隐私计算平台",
    track: "infra",
    hackathon_origin: "Privacy Summit 2024",
    survival_days: 240,
    highest_achievement: "获得政府合作意向",
    failure_reasons: ["team_disbanded", "no_business_model"],
    fatal_problem: "技术太超前，客户看不懂价值。核心成员被大厂挖走后项目就停了。",
    if_restart: "会把技术包装得更易懂，先做简单的隐私数据产品。",
    advice_for_successors: "toB的隐私计算很有前景，但销售周期很长。",
    assets: [
      { type: "source_code", label: "源代码", description: "MPC计算框架" },
      { type: "documents", label: "产品文档", description: "技术白皮书" },
      { type: "pitch_deck", label: "路演PPT", description: "政府项目投标PPT" },
    ],
    allow_inherit: false,
    helpful_count: 76,
    view_count: 1123,
    team_members: [
      { id: "u20", name: "CryptoPhD", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=phd", role: "创始人" },
      { id: "u21", name: "小钱", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=qian", role: "研究员" },
      { id: "u22", name: "小郑", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zheng", role: "工程师" },
    ],
    created_at: "2024-02-28",
  },
  {
    id: "11",
    project_name: "NFT 门票系统",
    track: "nft",
    hackathon_origin: "ETH Shanghai 2024",
    survival_days: 85,
    highest_achievement: "服务过3场线下活动",
    failure_reasons: ["lack_of_users", "no_business_model"],
    fatal_problem: "活动主办方不愿意承担区块链的技术风险和教育成本。",
    if_restart: "会先用传统技术做产品，再逐步引入区块链功能。",
    advice_for_successors: "toB的区块链产品要考虑客户的技术接受能力。",
    assets: [
      { type: "source_code", label: "源代码", description: "NFT门票铸造合约" },
      { type: "design_files", label: "设计稿", description: "小程序UI设计" },
    ],
    allow_inherit: true,
    helpful_count: 56,
    view_count: 890,
    team_members: [
      { id: "u23", name: "TicketDAO", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ticket", role: "创始人" },
    ],
    created_at: "2024-08-03",
  },
  {
    id: "12",
    project_name: "AI 代码助手",
    track: "ai",
    hackathon_origin: "AI Builder Summit",
    survival_days: 150,
    highest_achievement: "GitHub 500 Stars",
    failure_reasons: ["beaten_by_competitor", "out_of_money"],
    fatal_problem: "GitHub Copilot和Cursor太强了，我们的产品没有差异化。融资也很难。",
    if_restart: "会找到更垂直的场景，比如专做某个语言或框架的AI助手。",
    advice_for_successors: "AI编程助手赛道已经被大厂占领，要找细分市场。",
    assets: [
      { type: "source_code", label: "源代码", description: "VSCode插件代码" },
      { type: "documents", label: "产品文档", description: "技术架构文档" },
    ],
    allow_inherit: true,
    helpful_count: 112,
    view_count: 1678,
    team_members: [
      { id: "u24", name: "CodeGenius", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=code", role: "创始人" },
      { id: "u25", name: "小何", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=he", role: "全栈" },
    ],
    created_at: "2024-04-20",
  },
];

// Calculate stats
const calculateStats = (legacies: Legacy[]) => {
  const totalLegacies = legacies.length;
  const totalHelped = legacies.reduce((sum, l) => sum + l.helpful_count, 0);
  const totalInheritable = legacies.filter((l) => l.allow_inherit).length;

  // Failure reasons distribution
  const reasonCounts: Record<string, number> = {};
  legacies.forEach((legacy) => {
    legacy.failure_reasons.forEach((reason) => {
      reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
    });
  });

  const totalReasons = Object.values(reasonCounts).reduce((a, b) => a + b, 0);
  const failureDistribution = Object.entries(reasonCounts)
    .map(([reason, count]) => ({
      reason,
      count,
      percentage: Math.round((count / totalReasons) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  return { totalLegacies, totalHelped, totalInheritable, failureDistribution };
};

export default function LegacyPage() {
  const [selectedLegacy, setSelectedLegacy] = useState<Legacy | null>(null);
  const [showArchiveForm, setShowArchiveForm] = useState(false);
  const [filterTrack, setFilterTrack] = useState("all");
  const [filterReason, setFilterReason] = useState("all");
  const [filterInherit, setFilterInherit] = useState("all");
  const [sortBy, setSortBy] = useState<"newest" | "most_helpful" | "most_viewed">("newest");
  const [helpedLegacies, setHelpedLegacies] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [showChart, setShowChart] = useState(false);

  // Filter and sort legacies
  const filteredLegacies = useMemo(() => {
    let result = [...mockLegacies];

    if (filterTrack !== "all") {
      result = result.filter((l) => l.track === filterTrack);
    }

    if (filterReason !== "all") {
      result = result.filter((l) => l.failure_reasons.includes(filterReason));
    }

    if (filterInherit !== "all") {
      result = result.filter((l) =>
        filterInherit === "yes" ? l.allow_inherit : !l.allow_inherit
      );
    }

    switch (sortBy) {
      case "most_helpful":
        result.sort((a, b) => b.helpful_count - a.helpful_count);
        break;
      case "most_viewed":
        result.sort((a, b) => b.view_count - a.view_count);
        break;
      default:
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    return result;
  }, [filterTrack, filterReason, filterInherit, sortBy]);

  const stats = useMemo(() => calculateStats(mockLegacies), []);

  const handleHelpful = (legacyId: string) => {
    if (helpedLegacies.has(legacyId)) return;
    setHelpedLegacies((prev) => new Set([...prev, legacyId]));
  };

  const getReasonLabel = (reasonId: string) => {
    return FAILURE_REASONS.find((r) => r.id === reasonId)?.label || reasonId;
  };

  const getReasonIcon = (reasonId: string) => {
    return FAILURE_REASONS.find((r) => r.id === reasonId)?.icon || "📝";
  };

  const getAssetIcon = (type: string) => {
    return ASSET_TYPES.find((a) => a.type === type)?.icon || "📦";
  };

  // Detail view
  if (selectedLegacy) {
    return (
      <LegacyDetail
        legacy={selectedLegacy}
        onBack={() => setSelectedLegacy(null)}
        onHelpful={() => handleHelpful(selectedLegacy.id)}
        isHelpful={helpedLegacies.has(selectedLegacy.id)}
        getReasonLabel={getReasonLabel}
        getReasonIcon={getReasonIcon}
        getAssetIcon={getAssetIcon}
      />
    );
  }

  // Archive form
  if (showArchiveForm) {
    return (
      <ArchiveForm
        onBack={() => setShowArchiveForm(false)}
        onSubmit={(data) => {
          console.log("Archive submitted:", data);
          setShowArchiveForm(false);
        }}
        failureReasons={FAILURE_REASONS}
        assetTypes={ASSET_TYPES}
        tracks={TRACKS.filter((t) => t.id !== "all")}
      />
    );
  }

  return (
    <div className="flex h-full flex-col bg-zinc-50">
      {/* Header */}
      <div className="shrink-0 px-4 pt-12 pb-4 bg-white border-b border-zinc-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
              <span className="text-3xl">📚</span> 项目遗产库
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              失败是成功之母，复盘是最好的老师
            </p>
          </div>
          <button
            onClick={() => setShowArchiveForm(true)}
            className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-orange-500/25"
          >
            + 归档项目
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="shrink-0 px-4 py-4 bg-white">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-zinc-100 p-4"
          >
            <div className="text-3xl font-bold text-zinc-900">{stats.totalLegacies.toLocaleString()}</div>
            <div className="text-xs text-zinc-500 mt-1">项目复盘</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl bg-emerald-50 p-4"
          >
            <div className="text-3xl font-bold text-emerald-600">{stats.totalHelped.toLocaleString()}</div>
            <div className="text-xs text-zinc-500 mt-1">人次避坑</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-amber-50 p-4"
          >
            <div className="text-3xl font-bold text-amber-600">{stats.totalInheritable}</div>
            <div className="text-xs text-zinc-500 mt-1">可继承</div>
          </motion.div>
        </div>
      </div>

      {/* Failure Reasons Chart - Collapsible */}
      <div className="shrink-0 px-4 pb-4 bg-white">
        <button
          onClick={() => setShowChart(!showChart)}
          className="w-full rounded-2xl bg-zinc-100 p-3 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm">📊</span>
            <span className="text-sm font-medium text-zinc-700">失败原因分布</span>
          </div>
          <svg
            className={`w-4 h-4 text-zinc-400 transition-transform ${showChart ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <AnimatePresence>
          {showChart && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-3 space-y-2">
                {stats.failureDistribution.slice(0, 5).map((item, idx) => (
                  <div key={item.reason} className="flex items-center gap-2">
                    <span className="text-sm">{getReasonIcon(item.reason)}</span>
                    <span className="text-xs text-zinc-600 w-24 truncate">{getReasonLabel(item.reason)}</span>
                    <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, 
                            ${idx === 0 ? "#f97316" : idx === 1 ? "#eab308" : idx === 2 ? "#22c55e" : idx === 3 ? "#3b82f6" : "#8b5cf6"} 0%, 
                            ${idx === 0 ? "#ea580c" : idx === 1 ? "#ca8a04" : idx === 2 ? "#16a34a" : idx === 3 ? "#2563eb" : "#7c3aed"} 100%
                          )`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-zinc-500 w-10 text-right">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filters */}
      <div className="shrink-0 px-4 pb-3 bg-white border-b border-zinc-100">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            筛选
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-600 border-none outline-none"
          >
            <option value="newest">最新归档</option>
            <option value="most_helpful">最多帮助</option>
            <option value="most_viewed">最多查看</option>
          </select>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {TRACKS.map((track) => (
                    <button
                      key={track.id}
                      onClick={() => setFilterTrack(track.id)}
                      className={`rounded-full px-3 py-1 text-xs transition-all ${
                        filterTrack === track.id
                          ? "bg-amber-500 text-white"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {track.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <select
                    value={filterReason}
                    onChange={(e) => setFilterReason(e.target.value)}
                    className="flex-1 rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-600 border-none outline-none"
                  >
                    <option value="all">全部失败原因</option>
                    {FAILURE_REASONS.map((reason) => (
                      <option key={reason.id} value={reason.id}>
                        {reason.icon} {reason.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={filterInherit}
                    onChange={(e) => setFilterInherit(e.target.value)}
                    className="rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-600 border-none outline-none"
                  >
                    <option value="all">全部</option>
                    <option value="yes">可继承</option>
                    <option value="no">不可继承</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legacy Cards */}
      <div className="flex-1 overflow-y-auto px-4 py-4 bg-zinc-50">
        <div className="space-y-4">
          {filteredLegacies.map((legacy, idx) => (
            <motion.div
              key={legacy.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-sm"
            >
              {/* Card Header */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">💀</span>
                    <h3 className="font-semibold text-zinc-900">{legacy.project_name}</h3>
                  </div>
                  {legacy.allow_inherit && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-600">
                      可继承
                    </span>
                  )}
                </div>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5">
                    {TRACKS.find((t) => t.id === legacy.track)?.label || legacy.track}
                  </span>
                  <span>·</span>
                  <span>存活 {legacy.survival_days} 天</span>
                  <span>·</span>
                  <span>{legacy.hackathon_origin}</span>
                </div>

                {/* Failure Reasons */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {legacy.failure_reasons.map((reason) => (
                    <span
                      key={reason}
                      className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600"
                    >
                      <span>{getReasonIcon(reason)}</span>
                      {getReasonLabel(reason)}
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <div className="mt-3 rounded-lg bg-zinc-50 p-3 border border-zinc-100">
                  <p className="text-sm text-zinc-600 italic">
                    "{legacy.fatal_problem.slice(0, 100)}
                    {legacy.fatal_problem.length > 100 ? "..." : ""}"
                  </p>
                </div>

                {/* Assets */}
                {legacy.assets.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-xs text-zinc-500">📦 可继承：</span>
                    {legacy.assets.map((asset) => (
                      <span
                        key={asset.type}
                        className="inline-flex items-center gap-1 text-xs text-zinc-600"
                      >
                        {getAssetIcon(asset.type)} {asset.label}
                      </span>
                    ))}
                  </div>
                )}

                {/* Team */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-zinc-500">👥 原团队：</span>
                  <div className="flex -space-x-2">
                    {legacy.team_members.slice(0, 5).map((member) => (
                      <img
                        key={member.id}
                        src={member.avatar}
                        alt={member.name}
                        className="w-6 h-6 rounded-full border-2 border-white"
                      />
                    ))}
                    {legacy.team_members.length > 5 && (
                      <div className="w-6 h-6 rounded-full bg-zinc-100 border-2 border-white flex items-center justify-center text-xs text-zinc-500">
                        +{legacy.team_members.length - 5}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-zinc-100 px-4 py-3 flex items-center justify-between bg-zinc-50">
                <button
                  onClick={() => setSelectedLegacy(legacy)}
                  className="rounded-full bg-zinc-200 px-4 py-1.5 text-sm text-zinc-700 hover:bg-zinc-300 transition-colors"
                >
                  查看详情
                </button>
                <div className="flex items-center gap-3">
                  {legacy.allow_inherit && (
                    <button className="rounded-full bg-amber-100 px-3 py-1.5 text-sm text-amber-700 hover:bg-amber-200 transition-colors">
                      申请继承
                    </button>
                  )}
                  <button
                    onClick={() => handleHelpful(legacy.id)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-all ${
                      helpedLegacies.has(legacy.id)
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                    }`}
                  >
                    <span>💡</span>
                    <span>有帮助</span>
                    <span className="font-medium">
                      {legacy.helpful_count + (helpedLegacies.has(legacy.id) ? 1 : 0)}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
