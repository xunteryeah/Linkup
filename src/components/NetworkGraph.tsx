import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as d3 from "d3";

// 视图模式：人脉网络 或 项目关系
export type ViewMode = "network" | "projects";
export type ConnectionRole = "投资人" | "用户" | "公司" | "开发者" | "产品" | "销售";

// 人物节点
export interface PersonNode {
  id: string;
  name: string;
  avatar: string;
  role: ConnectionRole;
  title?: string;
  tags?: string[];
  connections: string[];
}

// 项目节点
export interface ProjectNode {
  id: string;
  name: string;
  cover?: string;
  desc: string;
  stage: string;
  hackathon?: string;
  tags: string[];
  members?: { id: string; name: string; avatar: string; role: string }[];
}

interface D3PersonNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  avatar: string;
  role: ConnectionRole;
  title?: string;
  tags?: string[];
  connections: string[];
  isCenter?: boolean;
}

interface D3ProjectNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  cover?: string;
  desc: string;
  stage: string;
  hackathon?: string;
  tags: string[];
  similarity?: number;
  isCenter?: boolean;
}

interface D3Link<T> extends d3.SimulationLinkDatum<T> {
  source: T;
  target: T;
  strength: number;
  similarity?: number;
}

interface NetworkGraphProps {
  mode: ViewMode;
  personNodes?: PersonNode[];
  projectNodes?: ProjectNode[];
  centerPerson?: {
    id: string;
    name: string;
    avatar: string;
  };
  centerProject?: ProjectNode;
  onClose: () => void;
  onPersonClick?: (person: PersonNode) => void;
  onProjectClick?: (project: ProjectNode) => void;
}

const roleConfig: Record<ConnectionRole, { color: string; strokeColor: string; icon: string }> = {
  投资人: { color: "#fbbf24", strokeColor: "#f59e0b", icon: "💰" },
  用户: { color: "#3b82f6", strokeColor: "#2563eb", icon: "👤" },
  公司: { color: "#a855f7", strokeColor: "#9333ea", icon: "🏢" },
  开发者: { color: "#10b981", strokeColor: "#059669", icon: "👨‍💻" },
  产品: { color: "#f43f5e", strokeColor: "#e11d48", icon: "📦" },
  销售: { color: "#06b6d4", strokeColor: "#0891b2", icon: "🎯" },
};

const stageColors: Record<string, { bg: string; text: string }> = {
  Idea: { bg: "#f4f4f5", text: "#71717a" },
  Demo: { bg: "#fef3c7", text: "#d97706" },
  已上线: { bg: "#d1fae5", text: "#059669" },
};

const allRoles: ConnectionRole[] = ["投资人", "用户", "公司", "开发者", "产品", "销售"];

// 计算两个项目之间的标签相似度
function calculateTagSimilarity(tags1: string[], tags2: string[]): number {
  if (tags1.length === 0 || tags2.length === 0) return 0;
  const set1 = new Set(tags1.map(t => t.toLowerCase()));
  const set2 = new Set(tags2.map(t => t.toLowerCase()));
  let intersection = 0;
  set1.forEach(tag => {
    if (set2.has(tag)) intersection++;
  });
  return intersection / Math.max(set1.size, set2.size);
}

export default function NetworkGraph({
  mode,
  personNodes = [],
  projectNodes = [],
  centerPerson,
  centerProject,
  onClose,
  onPersonClick,
  onProjectClick,
}: NetworkGraphProps) {
  const [activeRole, setActiveRole] = useState<ConnectionRole | "全部">("全部");
  const [selectedPerson, setSelectedPerson] = useState<D3PersonNode | null>(null);
  const [selectedProject, setSelectedProject] = useState<D3ProjectNode | null>(null);
  const [showDetailCard, setShowDetailCard] = useState(false);
  // Coffee Chat feature states
  const [showCoffeeModal, setShowCoffeeModal] = useState(false);
  const [coffeeMessage, setCoffeeMessage] = useState("");
  const [coffeeAnimating, setCoffeeAnimating] = useState(false);
  const [coffeeTargetPerson, setCoffeeTargetPerson] = useState<D3PersonNode | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const simulationRef = useRef<d3.Simulation<any, any> | null>(null);
  const personNodesRef = useRef<D3PersonNode[]>([]);
  const projectNodesRef = useRef<D3ProjectNode[]>([]);
  const personLinksRef = useRef<D3Link<D3PersonNode>[]>([]);
  const projectLinksRef = useRef<D3Link<D3ProjectNode>[]>([]);
  const [tick, setTick] = useState(0);

  // Update dimensions on mount/resize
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

  // Filter person nodes based on active role
  const filteredPersonNodes = useMemo(() => {
    if (mode !== "network") return [];
    return activeRole === "全部"
      ? personNodes
      : personNodes.filter(n => n.role === activeRole);
  }, [personNodes, activeRole, mode]);

  // Initialize D3 force simulation for Person Network
  useEffect(() => {
    if (mode !== "network" || dimensions.width === 0 || dimensions.height === 0 || !centerPerson) return;

    if (simulationRef.current) {
      simulationRef.current.stop();
      simulationRef.current = null;
    }

    const center: D3PersonNode = {
      id: centerPerson.id,
      name: centerPerson.name,
      avatar: centerPerson.avatar,
      role: "开发者",
      connections: filteredPersonNodes.map(n => n.id),
      isCenter: true,
      x: dimensions.width / 2,
      y: dimensions.height / 2,
      fx: dimensions.width / 2,
      fy: dimensions.height / 2,
    };

    const d3Nodes: D3PersonNode[] = [
      center,
      ...filteredPersonNodes.map(n => ({
        ...n,
        x: dimensions.width / 2 + (Math.random() - 0.5) * 200,
        y: dimensions.height / 2 + (Math.random() - 0.5) * 200,
      })),
    ];

    const links: D3Link<D3PersonNode>[] = [];
    
    filteredPersonNodes.forEach(node => {
      const targetNode = d3Nodes.find(n => n.id === node.id);
      if (targetNode) {
        links.push({
          source: center,
          target: targetNode,
          strength: 0.5,
        } as D3Link<D3PersonNode>);
      }
    });

    filteredPersonNodes.forEach(node => {
      node.connections.forEach(connId => {
        const targetNode = d3Nodes.find(n => n.id === connId);
        const sourceNode = d3Nodes.find(n => n.id === node.id);
        if (targetNode && sourceNode && !targetNode.isCenter) {
          const exists = links.some(
            l =>
              ((l.source as D3PersonNode).id === node.id && (l.target as D3PersonNode).id === connId) ||
              ((l.source as D3PersonNode).id === connId && (l.target as D3PersonNode).id === node.id)
          );
          if (!exists) {
            links.push({
              source: sourceNode,
              target: targetNode,
              strength: 0.8,
            } as D3Link<D3PersonNode>);
          }
        }
      });
    });

    personNodesRef.current = d3Nodes;
    personLinksRef.current = links;

    const simulation = d3.forceSimulation<D3PersonNode>(d3Nodes)
      .force("link", d3.forceLink<D3PersonNode, D3Link<D3PersonNode>>(links)
        .id(d => d.id)
        .distance(100)
        .strength(0.3)
      )
      .force("charge", d3.forceManyBody().strength(-150))
      .force("center", d3.forceCenter(dimensions.width / 2, dimensions.height / 2))
      .force("collision", d3.forceCollide().radius(40))
      .alphaDecay(0.05)
      .velocityDecay(0.4);

    let tickCount = 0;
    simulation.on("tick", () => {
      tickCount++;
      if (tickCount % 3 === 0) {
        setTick(t => t + 1);
      }
    });

    simulationRef.current = simulation;

    return () => {
      simulation.stop();
    };
  }, [mode, filteredPersonNodes, dimensions, centerPerson]);

  // Initialize D3 force simulation for Project Relations
  useEffect(() => {
    if (mode !== "projects" || dimensions.width === 0 || dimensions.height === 0) return;

    if (simulationRef.current) {
      simulationRef.current.stop();
      simulationRef.current = null;
    }

    // 创建项目节点，计算与中心项目的相似度
    const d3Nodes: D3ProjectNode[] = projectNodes.map((p, i) => {
      const isCenter = centerProject ? p.id === centerProject.id : i === 0;
      const similarity = centerProject && !isCenter 
        ? calculateTagSimilarity(p.tags, centerProject.tags)
        : 1;
      return {
        ...p,
        similarity,
        isCenter,
        x: isCenter ? dimensions.width / 2 : dimensions.width / 2 + (Math.random() - 0.5) * 300,
        y: isCenter ? dimensions.height / 2 : dimensions.height / 2 + (Math.random() - 0.5) * 300,
        fx: isCenter ? dimensions.width / 2 : undefined,
        fy: isCenter ? dimensions.height / 2 : undefined,
      };
    });

    // 创建基于相似度的连接
    const links: D3Link<D3ProjectNode>[] = [];
    const centerNode = d3Nodes.find(n => n.isCenter);
    
    if (centerNode) {
      d3Nodes.forEach(node => {
        if (!node.isCenter) {
          const similarity = calculateTagSimilarity(centerNode.tags, node.tags);
          links.push({
            source: centerNode,
            target: node,
            strength: 0.3 + similarity * 0.5,
            similarity,
          } as D3Link<D3ProjectNode>);
        }
      });
    }

    // 项目之间也创建连接（如果有共同标签）
    for (let i = 0; i < d3Nodes.length; i++) {
      for (let j = i + 1; j < d3Nodes.length; j++) {
        if (d3Nodes[i].isCenter || d3Nodes[j].isCenter) continue;
        const similarity = calculateTagSimilarity(d3Nodes[i].tags, d3Nodes[j].tags);
        if (similarity > 0.3) {
          links.push({
            source: d3Nodes[i],
            target: d3Nodes[j],
            strength: similarity * 0.5,
            similarity,
          } as D3Link<D3ProjectNode>);
        }
      }
    }

    projectNodesRef.current = d3Nodes;
    projectLinksRef.current = links;

    // 距离：相似度越高，距离越近
    const simulation = d3.forceSimulation<D3ProjectNode>(d3Nodes)
      .force("link", d3.forceLink<D3ProjectNode, D3Link<D3ProjectNode>>(links)
        .id(d => d.id)
        .distance(d => {
          const sim = (d as D3Link<D3ProjectNode>).similarity || 0;
          return 200 - sim * 120; // 相似度高的距离近
        })
        .strength(d => (d as D3Link<D3ProjectNode>).strength || 0.3)
      )
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(dimensions.width / 2, dimensions.height / 2))
      .force("collision", d3.forceCollide().radius(50))
      .alphaDecay(0.03)
      .velocityDecay(0.3);

    let tickCount = 0;
    simulation.on("tick", () => {
      tickCount++;
      if (tickCount % 3 === 0) {
        setTick(t => t + 1);
      }
    });

    simulationRef.current = simulation;

    return () => {
      simulation.stop();
    };
  }, [mode, projectNodes, dimensions, centerProject]);

  const handlePersonClick = useCallback((node: D3PersonNode) => {
    if (node.isCenter) return;
    setSelectedPerson(node);
    setShowDetailCard(true);
  }, []);

  const handleProjectClick = useCallback((node: D3ProjectNode) => {
    if (node.isCenter) return;
    setSelectedProject(node);
    setShowDetailCard(true);
  }, []);

  const handleRoleChange = useCallback((role: ConnectionRole | "全部") => {
    if (simulationRef.current) {
      simulationRef.current.stop();
    }
    setSelectedPerson(null);
    setShowDetailCard(false);
    setActiveRole(role);
  }, []);

  const getPersonRadius = (node: D3PersonNode) => {
    if (node.isCenter) return 35;
    return 25 + Math.min(node.connections.length * 3, 15);
  };

  const getProjectRadius = (node: D3ProjectNode) => {
    if (node.isCenter) return 40;
    const sim = node.similarity || 0.5;
    return 28 + sim * 12;
  };

  const currentPersonNodes = personNodesRef.current;
  const currentPersonLinks = personLinksRef.current;
  const currentProjectNodes = projectNodesRef.current;
  const currentProjectLinks = projectLinksRef.current;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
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
        <h1 className="text-lg font-semibold text-zinc-900">
          {mode === "network" ? "人脉网络" : "项目关系"}
        </h1>
        {mode === "network" ? (
          <button
            onClick={() => setShowCoffeeModal(true)}
            className="flex h-9 items-center gap-1.5 rounded-full bg-amber-100 px-3 text-amber-700 transition active:bg-amber-200"
          >
            <span className="text-base">☕</span>
            <span className="text-xs font-medium">咖啡之约</span>
          </button>
        ) : (
          <div className="w-9" />
        )}
      </header>

      {/* Role Filter for Network Mode */}
      {mode === "network" && (
        <div className="flex gap-2 overflow-x-auto bg-zinc-50 px-4 py-3 no-scrollbar">
          <button
            onClick={() => handleRoleChange("全部")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              activeRole === "全部"
                ? "border-rose-500 bg-rose-500 text-white"
                : "border-zinc-300 bg-white text-zinc-600"
            }`}
          >
            全部 ({personNodes.length})
          </button>
          {allRoles.map((role) => {
            const count = personNodes.filter(n => n.role === role).length;
            if (count === 0) return null;
            return (
              <button
                key={role}
                onClick={() => handleRoleChange(role)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  activeRole === role
                    ? "border-rose-500 bg-rose-500 text-white"
                    : "border-zinc-300 bg-white text-zinc-600"
                }`}
              >
                {roleConfig[role].icon} {role} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Similarity Legend for Projects Mode */}
      {mode === "projects" && (
        <div className="flex items-center justify-center gap-4 bg-zinc-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-zinc-300 to-emerald-500" />
            <span className="text-xs text-zinc-500">距离越近 = 相关性越高</span>
          </div>
        </div>
      )}

      {/* Network Canvas */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden">
        <svg ref={svgRef} className="absolute inset-0 h-full w-full">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            {/* Person clips */}
            {mode === "network" && currentPersonNodes.map(node => (
              <clipPath key={`clip-${node.id}`} id={`clip-${node.id}`}>
                <circle cx="0" cy="0" r={getPersonRadius(node) - 3} />
              </clipPath>
            ))}
            {/* Project clips */}
            {mode === "projects" && currentProjectNodes.map(node => (
              <clipPath key={`clip-proj-${node.id}`} id={`clip-proj-${node.id}`}>
                <circle cx="0" cy="0" r={getProjectRadius(node) - 3} />
              </clipPath>
            ))}
          </defs>

          {/* Person Network Mode */}
          {mode === "network" && (
            <>
              {/* Connection Lines */}
              <g className="links">
                {currentPersonLinks.map((link, i) => {
                  const sourceNode = link.source as D3PersonNode;
                  const targetNode = link.target as D3PersonNode;
                  const isHighlighted = selectedPerson && 
                    (sourceNode.id === selectedPerson.id || targetNode.id === selectedPerson.id);
                  return (
                    <g key={`link-${i}`}>
                      <line
                        x1={sourceNode.x || 0}
                        y1={sourceNode.y || 0}
                        x2={targetNode.x || 0}
                        y2={targetNode.y || 0}
                        stroke={coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) ? "#f59e0b" : isHighlighted ? "#f43f5e" : "#d4d4d8"}
                        strokeWidth={coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) ? 3 : isHighlighted ? 2.5 : 1.5}
                        strokeOpacity={coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) ? 1 : isHighlighted ? 1 : 0.5}
                        strokeDasharray={sourceNode.isCenter || targetNode.isCenter ? "0" : "5,5"}
                        className={coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) ? "animate-pulse" : ""}
                      >
                        {coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) && (
                          <animate
                            attributeName="stroke"
                            values="#f59e0b;#fbbf24;#f59e0b"
                            dur="0.8s"
                            repeatCount="indefinite"
                          />
                        )}
                      </line>
                      {/* Coffee animation - flowing particles along lines */}
                      {coffeeAnimating && (sourceNode.isCenter || targetNode.isCenter) && (
                        <>
                          <circle r="6" fill="#f59e0b" filter="url(#glow)">
                            <animateMotion
                              dur="1s"
                              repeatCount="indefinite"
                              path={`M${sourceNode.x || 0},${sourceNode.y || 0} L${targetNode.x || 0},${targetNode.y || 0}`}
                            />
                          </circle>
                          <circle r="4" fill="#fbbf24">
                            <animateMotion
                              dur="1s"
                              repeatCount="indefinite"
                              begin="0.3s"
                              path={`M${sourceNode.x || 0},${sourceNode.y || 0} L${targetNode.x || 0},${targetNode.y || 0}`}
                            />
                          </circle>
                          <circle r="3" fill="#fcd34d">
                            <animateMotion
                              dur="1s"
                              repeatCount="indefinite"
                              begin="0.6s"
                              path={`M${sourceNode.x || 0},${sourceNode.y || 0} L${targetNode.x || 0},${targetNode.y || 0}`}
                            />
                          </circle>
                        </>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Person Nodes */}
              <g className="nodes">
                {currentPersonNodes.map((node) => {
                  const radius = getPersonRadius(node);
                  const isSelected = selectedPerson?.id === node.id;
                  const roleStyle = roleConfig[node.role];
                  
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x || 0}, ${node.y || 0})`}
                      onClick={() => handlePersonClick(node)}
                      style={{ cursor: node.isCenter ? "default" : "pointer" }}
                    >
                      {/* Coffee glow effect when animating */}
                      {coffeeAnimating && !node.isCenter && (
                        <circle
                          r={radius + 8}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth={2}
                          strokeOpacity={0.6}
                        >
                          <animate
                            attributeName="r"
                            values={`${radius + 4};${radius + 12};${radius + 4}`}
                            dur="1.2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="stroke-opacity"
                            values="0.6;0.2;0.6"
                            dur="1.2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        r={radius + 4}
                        fill="none"
                        stroke={coffeeAnimating && !node.isCenter ? "#f59e0b" : node.isCenter ? "#f43f5e" : roleStyle.strokeColor}
                        strokeWidth={isSelected || node.isCenter || coffeeAnimating ? 3 : 2}
                        strokeOpacity={isSelected || node.isCenter || coffeeAnimating ? 1 : 0.5}
                        filter={isSelected || node.isCenter || coffeeAnimating ? "url(#glow)" : undefined}
                      />
                      <circle
                        r={radius}
                        fill={coffeeAnimating && !node.isCenter ? "#f59e0b" : node.isCenter ? "#f43f5e" : roleStyle.color}
                        fillOpacity={coffeeAnimating && !node.isCenter ? 0.4 : 0.2}
                      />
                      <image
                        href={node.avatar}
                        x={-radius + 3}
                        y={-radius + 3}
                        width={(radius - 3) * 2}
                        height={(radius - 3) * 2}
                        clipPath={`url(#clip-${node.id})`}
                        preserveAspectRatio="xMidYMid slice"
                      />
                      {!node.isCenter && (
                        <g transform={`translate(${radius * 0.7}, ${radius * 0.7})`}>
                          <circle r="10" fill={roleStyle.color} stroke="white" strokeWidth="2" />
                          <text textAnchor="middle" dominantBaseline="central" fontSize="10">
                            {roleConfig[node.role].icon}
                          </text>
                        </g>
                      )}
                      {node.isCenter && (
                        <g transform={`translate(${radius * 0.7}, ${radius * 0.7})`}>
                          <circle r="12" fill="#f43f5e" stroke="white" strokeWidth="2" />
                          <text textAnchor="middle" dominantBaseline="central" fontSize="9" fill="white" fontWeight="bold">
                            我
                          </text>
                        </g>
                      )}
                      <text y={radius + 16} textAnchor="middle" fill="#3f3f46" fontSize="11" fontWeight="500">
                        {node.name.length > 6 ? node.name.slice(0, 6) + "..." : node.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            </>
          )}

          {/* Project Relations Mode */}
          {mode === "projects" && (
            <>
              {/* Connection Lines with similarity color */}
              <g className="links">
                {currentProjectLinks.map((link, i) => {
                  const sourceNode = link.source as D3ProjectNode;
                  const targetNode = link.target as D3ProjectNode;
                  const isHighlighted = selectedProject && 
                    (sourceNode.id === selectedProject.id || targetNode.id === selectedProject.id);
                  const sim = link.similarity || 0;
                  // 相似度越高颜色越绿
                  const strokeColor = isHighlighted 
                    ? "#f43f5e" 
                    : `rgb(${Math.round(212 - sim * 100)}, ${Math.round(212 + sim * 40)}, ${Math.round(216 - sim * 100)})`;
                  return (
                    <line
                      key={`link-proj-${i}`}
                      x1={sourceNode.x || 0}
                      y1={sourceNode.y || 0}
                      x2={targetNode.x || 0}
                      y2={targetNode.y || 0}
                      stroke={strokeColor}
                      strokeWidth={isHighlighted ? 3 : 1.5 + sim * 1.5}
                      strokeOpacity={isHighlighted ? 1 : 0.4 + sim * 0.4}
                    />
                  );
                })}
              </g>

              {/* Project Nodes */}
              <g className="nodes">
                {currentProjectNodes.map((node) => {
                  const radius = getProjectRadius(node);
                  const isSelected = selectedProject?.id === node.id;
                  const sim = node.similarity || 1;
                  const stageStyle = stageColors[node.stage] || stageColors.Idea;
                  
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x || 0}, ${node.y || 0})`}
                      onClick={() => handleProjectClick(node)}
                      style={{ cursor: node.isCenter ? "default" : "pointer" }}
                    >
                      {/* Outer ring - 相似度越高越绿 */}
                      <circle
                        r={radius + 4}
                        fill="none"
                        stroke={node.isCenter ? "#f43f5e" : `rgb(${Math.round(100 - sim * 60)}, ${Math.round(180 + sim * 50)}, ${Math.round(130 + sim * 20)})`}
                        strokeWidth={isSelected || node.isCenter ? 3 : 2}
                        strokeOpacity={isSelected || node.isCenter ? 1 : 0.6}
                        filter={isSelected || node.isCenter ? "url(#glow)" : undefined}
                      />
                      
                      {/* Background */}
                      <circle
                        r={radius}
                        fill={node.isCenter ? "#fee2e2" : "#f0fdf4"}
                        fillOpacity={0.8}
                      />
                      
                      {/* Project icon or cover */}
                      {node.cover ? (
                        <image
                          href={node.cover}
                          x={-radius + 3}
                          y={-radius + 3}
                          width={(radius - 3) * 2}
                          height={(radius - 3) * 2}
                          clipPath={`url(#clip-proj-${node.id})`}
                          preserveAspectRatio="xMidYMid slice"
                        />
                      ) : (
                        <text textAnchor="middle" dominantBaseline="central" fontSize={radius * 0.6}>
                          🚀
                        </text>
                      )}

                      {/* Stage badge */}
                      <g transform={`translate(${radius * 0.7}, ${radius * 0.7})`}>
                        <circle r="10" fill={stageStyle.bg} stroke="white" strokeWidth="2" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="8" fill={stageStyle.text} fontWeight="600">
                          {node.stage === "已上线" ? "✓" : node.stage === "Demo" ? "D" : "I"}
                        </text>
                      </g>
                      
                      {/* Center badge */}
                      {node.isCenter && (
                        <g transform={`translate(${-radius * 0.7}, ${radius * 0.7})`}>
                          <circle r="12" fill="#f43f5e" stroke="white" strokeWidth="2" />
                          <text textAnchor="middle" dominantBaseline="central" fontSize="9" fill="white" fontWeight="bold">
                            中
                          </text>
                        </g>
                      )}

                      {/* Project name */}
                      <text y={radius + 16} textAnchor="middle" fill="#3f3f46" fontSize="11" fontWeight="500">
                        {node.name.length > 8 ? node.name.slice(0, 8) + "..." : node.name}
                      </text>
                      
                      {/* Similarity indicator */}
                      {!node.isCenter && (
                        <text y={radius + 28} textAnchor="middle" fill="#10b981" fontSize="9">
                          {Math.round(sim * 100)}% 相关
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </>
          )}
        </svg>

        {/* Legend for Network Mode */}
        {mode === "network" && (
          <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 border border-zinc-200 p-3 shadow-sm backdrop-blur">
            <p className="mb-2 text-xs text-zinc-500">角色图例</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {allRoles.slice(0, 6).map(role => (
                <div key={role} className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: roleConfig[role].color }} />
                  <span className="text-[10px] text-zinc-600">{role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Legend for Projects Mode */}
        {mode === "projects" && (
          <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 border border-zinc-200 p-3 shadow-sm backdrop-blur">
            <p className="mb-2 text-xs text-zinc-500">项目阶段</p>
            <div className="space-y-1">
              {Object.entries(stageColors).map(([stage, style]) => (
                <div key={stage} className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: style.bg, border: `1px solid ${style.text}` }} />
                  <span className="text-[10px] text-zinc-600">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Person Detail Card */}
      <AnimatePresence>
        {showDetailCard && selectedPerson && mode === "network" && (
          <motion.div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetailCard(false)}
          >
            <motion.div
              className="w-full max-w-sm rounded-3xl bg-white overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <div 
                className="relative h-24"
                style={{ background: `linear-gradient(135deg, ${roleConfig[selectedPerson.role].color}40, ${roleConfig[selectedPerson.role].color}20)` }}
              >
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                  <img 
                    src={selectedPerson.avatar} 
                    alt={selectedPerson.name}
                    className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-lg"
                  />
                </div>
                <button
                  onClick={() => setShowDetailCard(false)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zinc-600 backdrop-blur"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                  </svg>
                </button>
              </div>

              <div className="px-6 pb-6 pt-14 text-center">
                <span 
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: `${roleConfig[selectedPerson.role].color}20`, color: roleConfig[selectedPerson.role].color }}
                >
                  {roleConfig[selectedPerson.role].icon} {selectedPerson.role}
                </span>
                <h3 className="mt-3 text-xl font-bold text-zinc-900">{selectedPerson.name}</h3>
                {selectedPerson.title && (
                  <p className="mt-1 text-sm text-zinc-500">{selectedPerson.title}</p>
                )}
                {selectedPerson.tags && selectedPerson.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {selectedPerson.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {selectedPerson.connections.length > 0 && (
                  <p className="mt-4 text-xs text-zinc-400">
                    共同认识 {selectedPerson.connections.length} 人
                  </p>
                )}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowDetailCard(false)}
                    className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-600 active:bg-zinc-50"
                  >
                    关闭
                  </button>
                  <button
                    onClick={() => {
                      onPersonClick?.(selectedPerson as PersonNode);
                      setShowDetailCard(false);
                    }}
                    className="flex-1 rounded-xl bg-rose-500 py-3 text-sm font-medium text-white active:bg-rose-600"
                  >
                    查看详情
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Detail Card */}
      <AnimatePresence>
        {showDetailCard && selectedProject && mode === "projects" && (
          <motion.div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetailCard(false)}
          >
            <motion.div
              className="w-full max-w-sm rounded-3xl bg-white overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Cover image */}
              <div className="relative h-32">
                {selectedProject.cover ? (
                  <img 
                    src={selectedProject.cover} 
                    alt={selectedProject.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 to-emerald-200">
                    <span className="text-5xl">🚀</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <button
                  onClick={() => setShowDetailCard(false)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zinc-600 backdrop-blur"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                  </svg>
                </button>
                {/* Similarity badge */}
                {selectedProject.similarity !== undefined && (
                  <div className="absolute bottom-3 right-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white">
                    {Math.round(selectedProject.similarity * 100)}% 相关
                  </div>
                )}
              </div>

              <div className="px-6 pb-6 pt-4">
                {/* Stage badge */}
                <span 
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
                  style={{ 
                    backgroundColor: stageColors[selectedProject.stage]?.bg || "#f4f4f5",
                    color: stageColors[selectedProject.stage]?.text || "#71717a"
                  }}
                >
                  {selectedProject.stage === "已上线" ? "🎉" : selectedProject.stage === "Demo" ? "🛠" : "💡"} {selectedProject.stage}
                </span>

                <h3 className="mt-3 text-xl font-bold text-zinc-900">{selectedProject.name}</h3>
                
                {selectedProject.hackathon && (
                  <p className="mt-1 text-sm text-rose-500">{selectedProject.hackathon}</p>
                )}

                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                  {selectedProject.desc}
                </p>

                {selectedProject.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowDetailCard(false)}
                    className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-600 active:bg-zinc-50"
                  >
                    关闭
                  </button>
                  <button
                    onClick={() => {
                      onProjectClick?.(selectedProject as ProjectNode);
                      setShowDetailCard(false);
                    }}
                    className="flex-1 rounded-xl bg-rose-500 py-3 text-sm font-medium text-white active:bg-rose-600"
                  >
                    查看详情
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Coffee Chat Modal */}
      <AnimatePresence>
        {showCoffeeModal && mode === "network" && (
          <motion.div
            className="fixed inset-0 z-60 flex items-end justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCoffeeModal(false)}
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
              
              <div className="flex items-center gap-3">
                <span className="text-3xl">☕</span>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900">咖啡之约</h3>
                  <p className="text-sm text-zinc-500">用一杯咖啡的时间，聊聊你的想法</p>
                </div>
              </div>
              
              <div className="mt-5">
                <label className="text-sm font-medium text-zinc-700">写下你想聊的话题</label>
                <textarea
                  value={coffeeMessage}
                  onChange={(e) => setCoffeeMessage(e.target.value)}
                  placeholder="比如：我想聊聊 AI 产品的商业化思路，或者找人一起参加下一场 Hackathon..."
                  className="mt-2 h-28 w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-100"
                />
              </div>
              
              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => setShowCoffeeModal(false)}
                  className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-600 active:bg-zinc-50"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (coffeeMessage.trim()) {
                      setShowCoffeeModal(false);
                      setCoffeeAnimating(true);
                      // Animation lasts for 5 seconds
                      setTimeout(() => {
                        setCoffeeAnimating(false);
                        setCoffeeMessage("");
                      }, 5000);
                    }
                  }}
                  disabled={!coffeeMessage.trim()}
                  className="flex-1 rounded-xl bg-amber-500 py-3 text-sm font-medium text-white transition active:bg-amber-600 disabled:bg-zinc-200 disabled:text-zinc-400"
                >
                  ☕ 发送邀约
                </button>
              </div>
              
              <p className="mt-4 text-center text-xs text-zinc-400">
                💡 发送后，你的需求会以「咖啡之约」的形式传递到人脉网络
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
