import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Save, Check, LogOut, Trash2, Cpu, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import { useAuth } from "../hooks/useAuth";
import { getGeminiKey } from "../utils/ai";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [profileSaved, setProfileSaved] = useState(false);

  const [confirmLogout, setConfirmLogout] = useState(false);
  const [confirmClearData, setConfirmClearData] = useState(false);

  const geminiKey = getGeminiKey();
  const isKeySet = !!geminiKey && geminiKey !== "your_gemini_api_key_here";

  const handleSaveProfile = () => {
    if (!name.trim()) return;
    updateUser({ name: name.trim() });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleClearAllData = () => {
    ["eduai_chat_history", "eduai_favorites", "eduai_stats"].forEach((k) =>
      localStorage.removeItem(k)
    );
    setConfirmClearData(false);
    window.location.reload();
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
            className="mb-8"
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Sozlamalar
            </h1>
            <p className="text-gray-400">Ilovangizni sozlang</p>
          </motion.div>

          <div className="max-w-2xl space-y-6">
            {/* Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">Profil</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Ismingiz</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="w-full bg-white/5 border border-purple-500/10 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed"
                  />
                </div>

                <button
                  onClick={handleSaveProfile}
                  disabled={!name.trim() || name === user?.name}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {profileSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      Saqlandi!
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Saqlash
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Gemini AI info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Google Gemini AI</h3>
                  <p className="text-xs text-gray-400">gemini-2.0-flash modeli</p>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-4 rounded-xl border mb-4 ${
                isKeySet
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-red-500/10 border-red-500/20"
              }`}>
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isKeySet ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
                <div>
                  <p className={`text-sm font-medium ${isKeySet ? "text-green-300" : "text-red-300"}`}>
                    {isKeySet ? "API kalit ulangan" : "API kalit topilmadi"}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {isKeySet
                      ? "Gemini AI to'liq ishlashga tayyor"
                      : ".env faylda VITE_GEMINI_API_KEY ko'rsatilmagan"}
                  </p>
                </div>
              </div>

              {!isKeySet && (
                <div className="bg-slate-900/50 rounded-xl p-4 mb-4">
                  <p className="text-xs text-gray-400 mb-2 font-medium">Ulash uchun:</p>
                  <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside">
                    <li>
                      <a
                        href="https://aistudio.google.com/app/apikey"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 underline inline-flex items-center gap-1"
                      >
                        aistudio.google.com <ExternalLink className="w-3 h-3" />
                      </a>{" "}
                      dan bepul API kalit oling
                    </li>
                    <li>
                      Loyiha papkasidagi{" "}
                      <code className="bg-white/10 px-1.5 py-0.5 rounded">.env</code> faylni oching
                    </li>
                    <li>
                      <code className="bg-white/10 px-1.5 py-0.5 rounded">VITE_GEMINI_API_KEY=</code>{" "}
                      dan keyin kalitni yozing
                    </li>
                    <li>Dev serverni qayta ishga tushiring</li>
                  </ol>
                </div>
              )}

              <p className="text-xs text-gray-500">
                API kalit faqat{" "}
                <code className="bg-white/10 px-1 rounded">.env</code> faylda saqlanadi va
                tashqariga chiqmaydi.
              </p>
            </motion.div>

            {/* Danger zone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 backdrop-blur-sm border border-red-500/20 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-red-400 mb-5">Xavfli zona</h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-red-500/5 rounded-xl border border-red-500/10">
                  <div>
                    <p className="text-sm font-medium text-white">Barcha ma'lumotlarni tozalash</p>
                    <p className="text-xs text-gray-400">Chat tarixi, sevimlilar va statistika o'chadi</p>
                  </div>
                  {confirmClearData ? (
                    <div className="flex gap-2">
                      <button
                        onClick={handleClearAllData}
                        className="px-3 py-1.5 text-xs bg-red-500/30 hover:bg-red-500/50 border border-red-500/40 rounded-lg text-red-300 transition-all"
                      >
                        Ha, o'chirish
                      </button>
                      <button
                        onClick={() => setConfirmClearData(false)}
                        className="px-3 py-1.5 text-xs bg-white/5 rounded-lg text-gray-400 transition-all"
                      >
                        Bekor
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmClearData(true)}
                      className="flex items-center gap-2 px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-red-400 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                      Tozalash
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between p-4 bg-red-500/5 rounded-xl border border-red-500/10">
                  <div>
                    <p className="text-sm font-medium text-white">Chiqish</p>
                    <p className="text-xs text-gray-400">Hisobdan chiqish</p>
                  </div>
                  {confirmLogout ? (
                    <div className="flex gap-2">
                      <button
                        onClick={handleLogout}
                        className="px-3 py-1.5 text-xs bg-red-500/30 hover:bg-red-500/50 border border-red-500/40 rounded-lg text-red-300 transition-all"
                      >
                        Ha, chiqish
                      </button>
                      <button
                        onClick={() => setConfirmLogout(false)}
                        className="px-3 py-1.5 text-xs bg-white/5 rounded-lg text-gray-400 transition-all"
                      >
                        Bekor
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmLogout(true)}
                      className="flex items-center gap-2 px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-red-400 transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      Chiqish
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
