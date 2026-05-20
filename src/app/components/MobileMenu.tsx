import { Link, useLocation } from "react-router";
import { Home, BookOpen, Heart, History, BarChart3, Settings } from "lucide-react";
import { getFavorites } from "../utils/favorites";
import { loadFromLocalStorage } from "../utils/localStorage";

const tabs = [
  { icon: Home,     label: "Bosh sahifa", path: "/" },
  { icon: BookOpen, label: "Dashboard",   path: "/dashboard" },
  { icon: Heart,    label: "Sevimlilar",  path: "/favorites" },
  { icon: History,  label: "Tarix",       path: "/history" },
  { icon: BarChart3,label: "Statistika",  path: "/stats" },
  { icon: Settings, label: "Sozlamalar",  path: "/settings" },
];

export default function MobileMenu() {
  const location = useLocation();
  const favCount  = getFavorites().length;
  const histCount = (loadFromLocalStorage("eduai_chat_history") || []).length;

  // Chat sahifasida tab bar ko'rsatilmaydi (full-screen chat)
  if (location.pathname.startsWith("/chat")) return null;

  const getBadge = (path: string) => {
    if (path === "/favorites") return favCount  || null;
    if (path === "/history")   return histCount || null;
    return null;
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50
                    bg-slate-950/90 backdrop-blur-xl
                    border-t border-purple-500/20
                    flex items-stretch
                    pb-[env(safe-area-inset-bottom)]">
      {tabs.map((tab) => {
        const isActive =
          location.pathname === tab.path ||
          (tab.path !== "/" && location.pathname.startsWith(tab.path));
        const badge = getBadge(tab.path);

        return (
          <Link
            key={tab.path}
            to={tab.path}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 relative"
          >
            <div className="relative">
              <tab.icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? "text-purple-400" : "text-gray-500"
                }`}
              />
              {badge ? (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 flex items-center justify-center
                                 bg-purple-500 text-white text-[9px] font-bold rounded-full leading-none">
                  {badge > 99 ? "99+" : badge}
                </span>
              ) : null}
            </div>

            <span
              className={`text-[10px] leading-none transition-colors ${
                isActive ? "text-purple-400 font-medium" : "text-gray-600"
              }`}
            >
              {tab.label}
            </span>

            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
