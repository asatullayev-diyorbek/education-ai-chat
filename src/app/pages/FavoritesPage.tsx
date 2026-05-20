import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Trash2, BookOpen, Clock, Search } from "lucide-react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import MarkdownRenderer from "../components/MarkdownRenderer";
import { getFavorites, removeFavorite, FavoriteMessage } from "../utils/favorites";
import { subjects } from "../data/subjects";

export default function FavoritesPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<FavoriteMessage[]>(getFavorites());
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = favorites.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase()) ||
      f.subjectTitle.toLowerCase().includes(search.toLowerCase())
  );

  const handleRemove = (id: string) => {
    removeFavorite(id);
    setFavorites(getFavorites());
    if (expandedId === id) setExpandedId(null);
  };

  const getSubjectColor = (subjectId: string) => {
    const s = subjects.find((s) => s.id === subjectId);
    return s?.color || "from-purple-500 to-cyan-500";
  };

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
            className="mb-6"
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-2">
              Sevimlilar
            </h1>
            <p className="text-gray-400">Saqlangan AI javoblar</p>
          </motion.div>

          {favorites.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6"
            >
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Sevimlilardan qidiring..."
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
            </motion.div>
          )}

          {favorites.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/50">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Hali sevimli yo'q</h2>
              <p className="text-gray-400 mb-6">
                Chat sahifasida AI javobini ❤️ tugmasi bilan saqlang
              </p>
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 bg-gradient-to-r from-pink-600 to-rose-600 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all"
              >
                Fanga o'tish
              </button>
            </motion.div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>"{search}" bo'yicha natija topilmadi</p>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl">
              <p className="text-sm text-gray-400">{filtered.length} ta saqlangan javob</p>
              <AnimatePresence>
                {filtered.map((fav, index) => (
                  <motion.div
                    key={fav.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all"
                  >
                    <div
                      className="p-5 cursor-pointer"
                      onClick={() => setExpandedId(expandedId === fav.id ? null : fav.id)}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${getSubjectColor(fav.subject)} flex items-center justify-center flex-shrink-0`}>
                            <BookOpen className="w-4 h-4 text-white" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs text-purple-400 font-medium">{fav.subjectTitle}</span>
                            <p className="text-sm text-white font-medium truncate">{fav.question}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemove(fav.id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {new Date(fav.savedAt).toLocaleDateString("uz-UZ", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                        <span>•</span>
                        <span className="text-purple-400">
                          {expandedId === fav.id ? "Yopish ▲" : "Javobni ko'rish ▼"}
                        </span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedId === fav.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 border-t border-purple-500/20">
                            <div className="bg-black/20 rounded-xl p-4">
                              <MarkdownRenderer content={fav.answer} />
                            </div>
                            <div className="mt-3 flex justify-end">
                              <button
                                onClick={() => navigate(`/chat/${fav.subject}`)}
                                className="text-xs px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-xl text-purple-300 transition-all"
                              >
                                {fav.subjectTitle} chatini davom ettirish →
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
