import { useState } from "react";
import UsersPage from "./pages/UsersPage";
import ProjectsPage from "./pages/ProjectsPage";
import MePage from "./pages/MePage";
import RankingPage from "./pages/RankingPage";
import BountiesPage from "./pages/BountiesPage";
import LegacyPage from "./pages/LegacyPage";

type Tab = "users" | "projects" | "bounties" | "legacy" | "me";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <div className="flex h-dvh flex-col bg-white text-zinc-900">
      <div className="flex-1 overflow-hidden">
        {activeTab === "users" && <UsersPage />}
        {activeTab === "projects" && <ProjectsPage />}
        {activeTab === "bounties" && <BountiesPage />}
        {activeTab === "legacy" && <LegacyPage />}
        {activeTab === "me" && <MePage />}
      </div>

      <nav
        className="flex shrink-0 items-center justify-around border-t border-zinc-200 bg-white/95 backdrop-blur"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <TabButton
          label="用户"
          active={activeTab === "users"}
          onClick={() => setActiveTab("users")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          }
        />
        <TabButton
          label="项目"
          active={activeTab === "projects"}
          onClick={() => setActiveTab("projects")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
          }
        />
        <TabButton
          label="需求"
          active={activeTab === "bounties"}
          onClick={() => setActiveTab("bounties")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547Z"/></svg>
          }
        />
        <TabButton
          label="遗产"
          active={activeTab === "legacy"}
          onClick={() => setActiveTab("legacy")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
          }
        />
        <TabButton
          label="我"
          active={activeTab === "me"}
          onClick={() => setActiveTab("me")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
          }
        />
      </nav>
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
  icon,
  badge,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 transition ${
        active ? "text-rose-500" : "text-zinc-400"
      }`}
    >
      <div className="relative">
        {icon}
        {badge && badge > 0 && (
          <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
            {badge}
          </span>
        )}
      </div>
      <span className="text-xs">{label}</span>
    </button>
  );
}

export default App;
