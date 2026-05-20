import { useMemo } from "react";
import { motion } from "motion/react";
import { BarChart3, TrendingUp, Award, Flame, MessageSquare, Heart } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import { getStats } from "../utils/stats";
import { getFavorites } from "../utils/favorites";
import { subjects } from "../data/subjects";

export default function StatisticsPage() {
  const stats = getStats();
  const favorites = getFavorites();

  const last7Days = useMemo(() => {
    const days = [];
    const max = Math.max(1, ...Object.values(stats.dailyActivity));
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split("T")[0];
      const count = stats.dailyActivity[key] || 0;
      days.push({
        date: d.toLocaleDateString("uz-UZ", { weekday: "short" }),
        count,
        pct: Math.round((count / max) * 100),
      });
    }
    return days;
  }, [stats]);

  const topSubjects = useMemo(() => {
    return Object.entries(stats.subjectTimes)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([id, count]) => {
        const sub = subjects.find((s) => s.id === id);
        return { id, title: sub?.title || id, color: sub?.color || "from-purple-500 to-cyan-500", count };
      });
  }, [stats]);

  const total = Math.max(1, stats.totalMessages);

  const cards = [
    { label: "Jami savollar", value: stats.totalMessages, icon: MessageSquare, color: "from-purple-500 to-pink-500" },
    { label: "Ketma-ket kunlar", value: `${stats.streak} kun`, icon: Flame, color: "from-orange-500 to-red-500" },
    { label: "Sevimlilar", value: favorites.length, icon: Heart, color: "from-pink-500 to-rose-500" },
    { label: "Faol fanlar", value: Object.keys(stats.subjectTimes).length, icon: Award, color: "from-green-500 to-emerald-500" },
  ];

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
              Statistika
            </h1>
            <p className="text-gray-400">O'quv ko'rsatkichlaringiz</p>
          </motion.div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {cards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs text-gray-400 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-white">{card.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly bar chart */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-semibold text-white">Haftalik faollik</h2>
              </div>

              <div className="flex items-end gap-2 h-32">
                {last7Days.map((day, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div className="w-full relative flex items-end justify-center" style={{ height: "100px" }}>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${Math.max(4, day.pct)}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-purple-600 to-cyan-500"
                        style={{ maxHeight: "100%" }}
                      />
                    </div>
                    <span className="text-xs text-gray-400">{day.date}</span>
                    {day.count > 0 && (
                      <span className="text-xs text-purple-300">{day.count}</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Top subjects */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-semibold text-white">Top fanlar</h2>
              </div>

              {topSubjects.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400 text-sm">Hali statistika yo'q</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {topSubjects.map((sub, i) => (
                    <motion.div
                      key={sub.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${sub.color}`} />
                          <span className="text-sm text-white">{sub.title}</span>
                        </div>
                        <span className="text-xs text-gray-400">{sub.count} savol</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.round((sub.count / total) * 100)}%` }}
                          transition={{ delay: 0.7 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${sub.color}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
