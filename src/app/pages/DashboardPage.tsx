import { useMemo } from "react";
import { motion } from "motion/react";
import { TrendingUp, Award, Clock, Target, Flame, BookOpen, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import { Progress } from "../components/ui/progress";
import { subjects } from "../data/subjects";
import { getStats } from "../utils/stats";
import { loadFromLocalStorage } from "../utils/localStorage";
import { getFavorites } from "../utils/favorites";

export default function DashboardPage() {
  const navigate = useNavigate();
  const stats = getStats();
  const chatHistory = loadFromLocalStorage("eduai_chat_history") || [];
  const favorites = getFavorites();

  const subjectStats = useMemo(() => {
    return subjects.map((s) => {
      const msgs = stats.subjectTimes[s.id] || 0;
      const chat = chatHistory.find((c: any) => c.subject === s.id);
      const progress = Math.min(100, Math.round((msgs / Math.max(1, stats.totalMessages)) * 100 * subjects.length));
      return { ...s, msgs, progress: chat ? Math.max(10, progress) : 0, hasChat: !!chat };
    }).filter((s) => s.hasChat).sort((a, b) => b.msgs - a.msgs);
  }, [stats, chatHistory]);

  const statCards = [
    {
      label: "Jami savollar",
      value: stats.totalMessages.toString(),
      icon: MessageSquare,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Suhbatlar",
      value: chatHistory.length.toString(),
      icon: BookOpen,
      color: "from-cyan-500 to-blue-500",
    },
    {
      label: "Sevimlilar",
      value: favorites.length.toString(),
      icon: Award,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Ketma-ket kunlar",
      value: `${stats.streak} kun`,
      icon: Flame,
      color: "from-orange-500 to-red-500",
    },
  ];

  const recentChats = [...chatHistory]
    .sort(
      (a: any, b: any) =>
        new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
    )
    .slice(0, 5);

  const todayKey = new Date().toISOString().split("T")[0];
  const todayMsgs = stats.dailyActivity[todayKey] || 0;
  const dailyGoal = 10;
  const dailyProgress = Math.min(100, Math.round((todayMsgs / dailyGoal) * 100));

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <MobileMenu />

      <div className="flex-1 lg:ml-64 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 pb-20 lg:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Dashboard
            </h1>
            <p className="text-gray-400">O'quv jarayoningizni kuzatib boring</p>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 overflow-hidden hover:border-purple-500/50 transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative z-10">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Subject progress */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">Fanlar bo'yicha faollik</h2>
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>

              {subjectStats.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400 text-sm mb-4">Hali hech qaysi fanda chatlanmagan</p>
                  <button
                    onClick={() => navigate("/")}
                    className="px-4 py-2 text-sm bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-xl text-purple-300 transition-all"
                  >
                    Fan tanlash
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {subjectStats.slice(0, 5).map((subject, index) => (
                    <motion.div
                      key={subject.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      onClick={() => navigate(`/chat/${subject.id}`)}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-all"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <span className="text-sm font-bold text-white">{subject.title.charAt(0)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <h3 className="text-sm font-semibold text-white">{subject.title}</h3>
                          <span className="text-xs text-gray-400">{subject.msgs} savol</span>
                        </div>
                        <Progress value={subject.progress} className="h-1.5" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Recent activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-5">
                <Clock className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-semibold text-white">So'nggi suhbatlar</h2>
              </div>

              {recentChats.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">Hali suhbat yo'q</p>
              ) : (
                <div className="space-y-3">
                  {recentChats.map((chat: any, index: number) => {
                    const sub = subjects.find((s) => s.id === chat.subject);
                    const userMsgs = chat.messages.filter((m: any) => m.role === "user").length;
                    return (
                      <motion.div
                        key={chat.subject}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        onClick={() => navigate(`/chat/${chat.subject}`)}
                        className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 border border-purple-500/10 hover:border-purple-500/30 rounded-xl cursor-pointer transition-all"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${sub?.color || "from-purple-500 to-cyan-500"} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-xs font-bold text-white">{sub?.title.charAt(0)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{sub?.title || chat.subject}</p>
                          <p className="text-xs text-gray-400">{userMsgs} savol</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>

          {/* Daily goal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-purple-900/30 via-purple-800/20 to-cyan-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 lg:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Bugungi maqsad</h2>
                  <p className="text-gray-300 text-sm">{dailyGoal} ta savol berish</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">{todayMsgs}</p>
                  <p className="text-sm text-gray-400">/ {dailyGoal}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Progress value={dailyProgress} className="h-3 flex-1" />
                <span className="text-sm font-medium text-purple-400 flex-shrink-0">{dailyProgress}%</span>
              </div>
              {dailyProgress >= 100 && (
                <p className="text-sm text-green-400 mt-3 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Tabriklaymiz! Bugungi maqsadga yetdingiz! 🎉
                </p>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
