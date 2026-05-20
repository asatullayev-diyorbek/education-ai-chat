import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { History, MessageSquare, Trash2, ArrowRight, BookOpen, Clock } from "lucide-react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import { useChatHistory } from "../hooks/useChatHistory";
import { subjects } from "../data/subjects";

export default function HistoryPage() {
  const navigate = useNavigate();
  const { chatHistory, clearSubjectChat, clearHistory } = useChatHistory();
  const [confirmClear, setConfirmClear] = useState(false);

  const getSubject = (id: string) => subjects.find((s) => s.id === id);

  const sorted = [...chatHistory].sort(
    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );

  const handleClearOne = (subjectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    clearSubjectChat(subjectId);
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
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                Chat Tarixi
              </h1>
              <p className="text-gray-400">{chatHistory.length} ta suhbat</p>
            </div>

            {chatHistory.length > 0 && (
              <div className="flex items-center gap-3">
                {confirmClear ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-400">Ishonchingiz komilmi?</span>
                    <button
                      onClick={() => { clearHistory(); setConfirmClear(false); }}
                      className="px-3 py-1.5 text-xs bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-xl text-red-400 transition-all"
                    >
                      Ha, o'chirish
                    </button>
                    <button
                      onClick={() => setConfirmClear(false)}
                      className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 border border-purple-500/20 rounded-xl text-gray-400 transition-all"
                    >
                      Bekor
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmClear(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-red-400 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    Hammasini o'chirish
                  </button>
                )}
              </div>
            )}
          </motion.div>

          {chatHistory.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
                <History className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Hali tarix yo'q</h2>
              <p className="text-gray-400 mb-6">
                Fan bilan chatda suhbatlashganingizdan so'ng tarix bu yerda ko'rinadi
              </p>
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                Fan tanlash
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4 max-w-3xl">
              <AnimatePresence>
                {sorted.map((chat, index) => {
                  const sub = getSubject(chat.subject);
                  const lastMsg = chat.messages[chat.messages.length - 1];
                  const userMsgs = chat.messages.filter((m) => m.role === "user");

                  return (
                    <motion.div
                      key={chat.subject}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => navigate(`/chat/${chat.subject}`)}
                      className="group bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/50 hover:bg-white/8 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sub?.color || "from-purple-500 to-cyan-500"} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-base font-semibold text-white">
                              {sub?.title || chat.subject}
                            </h3>
                            <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full">
                              {userMsgs.length} savol
                            </span>
                          </div>

                          {lastMsg && lastMsg.role === "user" && (
                            <p className="text-sm text-gray-400 truncate">
                              "{lastMsg.content}"
                            </p>
                          )}

                          <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>
                              {new Date(chat.lastUpdated).toLocaleDateString("uz-UZ", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}{" "}
                              {new Date(chat.lastUpdated).toLocaleTimeString("uz-UZ", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => handleClearOne(chat.subject, e)}
                            className="p-2 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
