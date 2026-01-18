import { useState } from "react";

export type User = {
  id: string;
  name: string;
  avatar: string;
  title: string;
  status: string;
  tags: string[];
  hackathons: string[];
  sharedProjects?: string[];
};

export const mockUsers: User[] = [
  {
    id: "1",
    name: "李明",
    avatar: "https://i.pravatar.cc/150?u=lm",
    title: "全栈工程师",
    status: "寻找合作",
    tags: ["React", "Node.js", "AI"],
    hackathons: ["X-Hackathon 2025", "DoraHacks"],
    sharedProjects: ["MindFocus"],
  },
  {
    id: "2",
    name: "王小雨",
    avatar: "https://i.pravatar.cc/150?u=wxy",
    title: "产品设计师",
    status: "在校",
    tags: ["Figma", "用户研究", "交互设计"],
    hackathons: ["Hackathon China", "X-Hackathon 2025"],
    sharedProjects: ["TalkCoach"],
  },
  {
    id: "3",
    name: "张铭",
    avatar: "https://i.pravatar.cc/150?u=zm",
    title: "后端开发",
    status: "工作中",
    tags: ["Go", "Rust", "分布式"],
    hackathons: ["DoraHacks", "ETH Beijing"],
  },
  {
    id: "4",
    name: "陈思琪",
    avatar: "https://i.pravatar.cc/150?u=csq",
    title: "AI 研究员",
    status: "寻找合作",
    tags: ["LLM", "CV", "PyTorch"],
    hackathons: ["X-Hackathon 2025"],
    sharedProjects: ["MindFocus"],
  },
  {
    id: "5",
    name: "周杰",
    avatar: "https://i.pravatar.cc/150?u=zj",
    title: "前端工程师",
    status: "实习中",
    tags: ["Vue", "TypeScript", "WebGL"],
    hackathons: ["Hackathon China"],
  },
];

export const statusColors: Record<string, string> = {
  寻找合作: "bg-rose-100 text-rose-600 border-rose-200",
  在校: "bg-blue-100 text-blue-600 border-blue-200",
  工作中: "bg-zinc-100 text-zinc-600 border-zinc-200",
  实习中: "bg-amber-100 text-amber-600 border-amber-200",
};

// Role filter tags
const roleFilters = [
  { id: "all", label: "全部", keywords: [] },
  { id: "product", label: "产品", keywords: ["产品", "PM", "运营"] },
  { id: "design", label: "设计", keywords: ["设计", "UI", "UX", "Figma", "交互"] },
  { id: "frontend", label: "前端", keywords: ["前端", "React", "Vue", "TypeScript", "WebGL", "CSS"] },
  { id: "backend", label: "后端", keywords: ["后端", "Go", "Rust", "Node.js", "Java", "分布式"] },
  { id: "fullstack", label: "全栈", keywords: ["全栈"] },
  { id: "ai", label: "AI", keywords: ["AI", "LLM", "CV", "PyTorch", "机器学习", "深度学习"] },
];

function matchesRoleFilter(user: User, filterId: string): boolean {
  if (filterId === "all") return true;
  const filter = roleFilters.find(f => f.id === filterId);
  if (!filter) return true;
  
  const userText = `${user.title} ${user.tags.join(" ")}`;
  return filter.keywords.some(keyword => userText.includes(keyword));
}

const myInfo = {
  name: "林晓",
  hackathons: ["X-Hackathon 2025", "DoraHacks", "ETH Beijing", "Hackathon China"],
  projects: ["MindFocus", "TalkCoach"],
};

function generateIcebreaker(user: User): string[] {
  const sharedHackathons = user.hackathons.filter((h) => myInfo.hackathons.includes(h));
  const sharedProjects = user.sharedProjects?.filter((p) => myInfo.projects.includes(p)) || [];
  
  const messages: string[] = [];
  
  messages.push(`Hi ${user.name}，我是${myInfo.name}！很高兴在 Bomchill 上看到你 👋`);
  
  if (sharedHackathons.length > 0) {
    messages.push(`我发现我们都参加过 ${sharedHackathons[0]}，你当时的项目体验怎么样？`);
  }
  
  if (sharedProjects.length > 0) {
    messages.push(`我们在 ${sharedProjects[0]} 项目有过合作！想问问你后续有没有继续迭代这个想法？`);
  }
  
  if (user.tags.some(t => ["AI", "LLM", "CV", "PyTorch"].includes(t))) {
    messages.push(`看到你在 AI 方向很有经验，最近我正好在探索 LLM 应用，想交流一下思路。`);
  }
  
  messages.push(`有空的话一起喝杯咖啡聊聊？期待你的回复！`);
  
  return messages;
}

export default function UsersPage() {
  const [chatUser, setChatUser] = useState<User | null>(null);

  return (
    <div className="flex h-full flex-col">
      {chatUser ? (
        <ChatView user={chatUser} onBack={() => setChatUser(null)} />
      ) : (
        <UserList onSelectUser={setChatUser} />
      )}
    </div>
  );
}

function UserList({ onSelectUser }: { onSelectUser: (user: User) => void }) {
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  const filteredUsers = mockUsers.filter(user => matchesRoleFilter(user, selectedFilter));

  return (
    <>
      <header
        className="border-b border-zinc-200 bg-white/90 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)" }}
      >
        <div className="flex items-center justify-between px-4 pb-3">
          <h1 className="text-lg font-semibold text-zinc-900">用户</h1>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
        </div>
        
        {/* Role Filter Tags */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
          {roleFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedFilter === filter.id
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto bg-zinc-50 px-4 py-4">
        <p className="mb-4 text-sm text-zinc-500">
          {selectedFilter === "all" ? "同场 Hackathon 参与者" : `${roleFilters.find(f => f.id === selectedFilter)?.label}方向的参与者`}
          <span className="ml-2 text-zinc-400">({filteredUsers.length})</span>
        </p>
        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm active:bg-zinc-50"
              onClick={() => onSelectUser(user)}
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="h-14 w-14 rounded-xl border border-zinc-200 object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-zinc-900">{user.name}</p>
                  <span className={`rounded-full border px-2 py-0.5 text-xs ${statusColors[user.status]}`}>
                    {user.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-500">{user.title}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {user.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs text-zinc-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex h-14 items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-zinc-400"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </div>
          ))}
          
          {filteredUsers.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-zinc-400"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <p className="text-sm text-zinc-500">暂无该角色的用户</p>
              <button
                onClick={() => setSelectedFilter("all")}
                className="mt-3 text-sm text-rose-500 hover:underline"
              >
                查看全部用户
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

type ChatMessage = {
  id: string;
  type: "text" | "image" | "icebreaker";
  content: string;
  sender: "me" | "them" | "system";
  timestamp: Date;
};

function ChatView({ user, onBack }: { user: User; onBack: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      type: "text",
      content: `你和 ${user.name} 的对话开始了！可以发送合照来帮助对号入座 📸`,
      sender: "system",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [showIcebreaker, setShowIcebreaker] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);

  const handleSendText = () => {
    if (!inputText.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      type: "text",
      content: inputText,
      sender: "me",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  const handleSendPhoto = () => {
    const mockPhotoUrl = "/images/hackathon-team.jpg";
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      type: "image",
      content: mockPhotoUrl,
      sender: "me",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "-tag",
          type: "text",
          content: `📍 合照已发送！${user.name} 可以点击照片标注自己的位置，方便你们对号入座。`,
          sender: "system",
          timestamp: new Date(),
        },
      ]);
    }, 500);
  };

  const handleGenerateIcebreaker = () => {
    setGeneratingAI(true);
    setShowIcebreaker(false);
    
    setTimeout(() => {
      const icebreakers = generateIcebreaker(user);
      const combined = icebreakers.join("\n\n");
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        type: "icebreaker",
        content: combined,
        sender: "me",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMsg]);
      setGeneratingAI(false);
    }, 1200);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-50">
      <header
        className="flex items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 backdrop-blur"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)", paddingBottom: "12px" }}
      >
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-xl border border-zinc-200 object-cover" />
        <div className="flex-1">
          <p className="font-semibold text-zinc-900">{user.name}</p>
          <p className="text-xs text-zinc-500">{user.title}</p>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-xs ${statusColors[user.status]}`}>
          {user.status}
        </span>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {generatingAI && (
            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <div className="flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-rose-500" style={{ animationDelay: "0ms" }} />
                <span className="h-2 w-2 animate-bounce rounded-full bg-rose-500" style={{ animationDelay: "150ms" }} />
                <span className="h-2 w-2 animate-bounce rounded-full bg-rose-500" style={{ animationDelay: "300ms" }} />
              </div>
              AI 正在生成破冰话术...
            </div>
          )}
        </div>
      </main>

      {showIcebreaker && (
        <div className="border-t border-zinc-200 bg-white px-4 py-3">
          <p className="mb-2 text-xs text-zinc-500">AI 破冰建议</p>
          <div className="space-y-2">
            <button
              onClick={handleGenerateIcebreaker}
              className="w-full rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-left text-sm text-rose-600 active:bg-rose-100"
            >
              ✨ 生成智能破冰话术（基于共同经历）
            </button>
            <button
              onClick={() => {
                setInputText(`Hi ${user.name}，我是林晓！我们都参加过 ${user.hackathons[0]}，想认识一下 👋`);
                setShowIcebreaker(false);
              }}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-left text-sm text-zinc-600 active:bg-zinc-100"
            >
              📝 使用标准模板
            </button>
          </div>
        </div>
      )}

      <footer
        className="border-t border-zinc-200 bg-white px-4 py-3"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={handleSendPhoto}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 active:bg-zinc-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
          </button>
          <button
            onClick={() => setShowIcebreaker(!showIcebreaker)}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full active:bg-zinc-200 ${showIcebreaker ? "bg-rose-100 text-rose-500" : "bg-zinc-100 text-zinc-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"/><path d="M18.259 8.715 18 9.75l-.259-1.035a3 3 0 0 0-2.057-2.057L14.65 6.4l1.034-.259a3 3 0 0 0 2.057-2.057L18 3.05l.259 1.034a3 3 0 0 0 2.057 2.057l1.034.259-1.034.259a3 3 0 0 0-2.057 2.057Z"/></svg>
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendText()}
            placeholder="输入消息..."
            className="h-11 flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-rose-300"
          />
          <button
            onClick={handleSendText}
            disabled={!inputText.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white disabled:opacity-40 active:bg-rose-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
      </footer>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.sender === "system") {
    return (
      <div className="flex justify-center">
        <p className="rounded-xl bg-zinc-200/60 px-4 py-2 text-center text-xs text-zinc-500">{message.content}</p>
      </div>
    );
  }

  const isMe = message.sender === "me";

  if (message.type === "image") {
    return (
      <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
        <div className="max-w-[70%] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <img src={message.content} alt="合照" className="h-auto w-full object-cover" />
          <div className="bg-zinc-50 px-3 py-2 text-xs text-zinc-500">
            📸 点击可标注人物位置
          </div>
        </div>
      </div>
    );
  }

  if (message.type === "icebreaker") {
    return (
      <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
        <div className="max-w-[85%] rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-4 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-xs text-rose-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"/></svg>
            AI 生成破冰话术
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-700">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
          isMe ? "bg-rose-500 text-white" : "bg-white text-zinc-700 border border-zinc-200"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
