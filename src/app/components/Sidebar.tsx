import { Home, BookOpen, Heart, History, BarChart3, Settings, Brain } from "lucide-react";
import { Link, useLocation } from "react-router";
import { getFavorites } from "../utils/favorites";
import { loadFromLocalStorage } from "../utils/localStorage";

const sidebarItems = [
  { icon: Home, label: "Bosh sahifa", path: "/" },
  { icon: BookOpen, label: "Dashboard", path: "/dashboard" },
  { icon: Heart, label: "Sevimlilar", path: "/favorites" },
  { icon: History, label: "Tarix", path: "/history" },
  { icon: BarChart3, label: "Statistika", path: "/stats" },
  { icon: Settings, label: "Sozlamalar", path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();
  const favCount = getFavorites().length;
  const historyCount = (loadFromLocalStorage("eduai_chat_history") || []).length;

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-black/20 backdrop-blur-xl border-r border-purple-500/20 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            EduAI
          </h1>
        </div>

        <nav className="space-y-1">
          {sidebarItems.map((item, index) => {
            const isActive = location.pathname === item.path ||
              (item.path !== "/" && location.pathname.startsWith(item.path));

            let badge: number | null = null;
            if (item.path === "/favorites") badge = favCount;
            if (item.path === "/history") badge = historyCount;

            return (
              <Link key={item.path} to={item.path}>
                <div
                  className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 shadow-lg shadow-purple-500/10"
                      : "hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon
                      className={`w-5 h-5 ${isActive ? "text-purple-400" : "text-gray-400"}`}
                    />
                    <span className={`text-sm ${isActive ? "text-white font-medium" : "text-gray-400"}`}>
                      {item.label}
                    </span>
                  </div>
                  {badge ? (
                    <span className="text-xs px-2 py-0.5 bg-purple-500/30 text-purple-300 rounded-full">
                      {badge}
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

    </aside>
  );
}
