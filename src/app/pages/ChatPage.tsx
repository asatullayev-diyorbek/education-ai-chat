import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Send,
  BookOpen,
  Clock,
  Lightbulb,
  Heart,
  Trash2,
  AlertCircle,
  ChevronLeft,
  Copy,
  Check,
  Square,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import MarkdownRenderer from "../components/MarkdownRenderer";
import { subjects } from "../data/subjects";
import { useChatHistory } from "../hooks/useChatHistory";
import { streamMessage, AIMessage, getGeminiKey } from "../utils/ai";
import { addFavorite, getFavorites, removeFavorite } from "../utils/favorites";
import { recordMessage, recordSession } from "../utils/stats";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const { saveChat, getChatBySubject, clearSubjectChat } = useChatHistory();
  const currentSubject = subjects.find((s) => s.id === subject);

  const getInitialMessages = (): Message[] => [
    {
      id: "welcome",
      role: "assistant",
      content: currentSubject
        ? `## Assalomu alaykum! 👋\n\nMen **${currentSubject.title}** bo'yicha AI o'qituvchingizman.\n\n${currentSubject.description} mavzusida savollaringizga javob beraman.\n\n> ⚠️ Eslatma: Men faqat **${currentSubject.title}** faniga doir savollarga javob beraman.\n\nQanday savol bor? 🎯`
        : `## Assalomu alaykum! 👋\n\nMen AI o'qituvchingizman. Fan tanlang va boshlaylik!`,
      timestamp: new Date(),
    },
  ];

  const [messages, setMessages] = useState<Message[]>(getInitialMessages());
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(getFavorites());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sessionStarted, setSessionStarted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<boolean>(false);

  const geminiKey = getGeminiKey();
  const hasApiKey = !!geminiKey && geminiKey !== "your_gemini_api_key_here";

  useEffect(() => {
    if (subject) {
      const saved = getChatBySubject(subject);
      if (saved && saved.messages.length > 1) {
        setMessages(saved.messages);
      } else {
        setMessages(getInitialMessages());
      }
    }
  }, [subject]);

  // Auto-scroll pastga — streaming davomida ham ishlaydi
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isTyping) return;
    if (!hasApiKey) {
      setError(".env faylda VITE_GEMINI_API_KEY ko'rsatilmagan. Serverni qayta ishga tushiring.");
      return;
    }

    if (!sessionStarted) {
      recordSession();
      setSessionStarted(true);
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    const aiMessageId = `ai-${Date.now()}`;
    const aiPlaceholder: Message = {
      id: aiMessageId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
    };

    const messagesWithUser = [...messages, userMessage];
    setMessages([...messagesWithUser, aiPlaceholder]);
    setInput("");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    setIsTyping(true);
    setStreamingId(aiMessageId);
    setError("");
    abortRef.current = false;

    const aiHistory: AIMessage[] = messagesWithUser
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, content: m.content }));

    await streamMessage(aiHistory, subject || "default", {
      onChunk: (chunk) => {
        if (abortRef.current) return;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMessageId ? { ...m, content: m.content + chunk } : m
          )
        );
      },
      onDone: (fullText) => {
        setStreamingId(null);
        setIsTyping(false);

        setMessages((prev) => {
          const finalMessages = prev.map((m) =>
            m.id === aiMessageId ? { ...m, content: fullText } : m
          );
          if (subject && !abortRef.current) {
            saveChat(subject, finalMessages);
            recordMessage(subject);
          }
          return finalMessages;
        });
      },
      onError: (err) => {
        setStreamingId(null);
        setIsTyping(false);
        setError(err.message);
        // placeholder ni o'chirish
        setMessages(messagesWithUser);
      },
    });
  }, [input, isTyping, hasApiKey, messages, subject, sessionStarted]);

  const handleStop = () => {
    abortRef.current = true;
    setStreamingId(null);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleFavorite = (msg: Message, prevMsg: Message | null) => {
    const existing = favorites.find((f) => f.id === msg.id);
    if (existing) {
      removeFavorite(msg.id);
    } else {
      addFavorite({
        id: msg.id,
        subject: subject || "",
        subjectTitle: currentSubject?.title || "",
        question: prevMsg?.content || "",
        answer: msg.content,
      } as any);
    }
    setFavorites(getFavorites());
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    if (subject) clearSubjectChat(subject);
    setMessages(getInitialMessages());
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <MobileMenu />

      <div className="flex-1 lg:ml-64 flex flex-col">
        <Navbar />

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat header */}
            {currentSubject && (
              <div className="px-4 lg:px-6 py-3 bg-black/20 border-b border-purple-500/20 flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={() => navigate("/")}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-all lg:hidden"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${currentSubject.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-semibold text-white truncate">{currentSubject.title}</h2>
                  <p className="text-xs text-gray-400 truncate">{currentSubject.description}</p>
                </div>
                <button
                  onClick={handleClearChat}
                  className="p-2 rounded-xl hover:bg-white/10 transition-all text-gray-400 hover:text-red-400"
                  title="Chatni tozalash"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
              <AnimatePresence initial={false}>
                {messages.map((message, index) => {
                  const prevMsg = index > 0 ? messages[index - 1] : null;
                  const isFav = favorites.some((f) => f.id === message.id);
                  const isStreaming = streamingId === message.id;

                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`group relative ${message.role === "user" ? "max-w-sm lg:max-w-xl" : "flex-1 max-w-2xl"}`}>
                        <div
                          className={`px-5 py-4 rounded-2xl ${
                            message.role === "user"
                              ? "bg-gradient-to-br from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/30 rounded-br-sm"
                              : "bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-bl-sm"
                          }`}
                        >
                          {message.role === "assistant" ? (
                            <>
                              {/* Streaming bo'lsa va hali content yo'q — to'lqin */}
                              {isStreaming && message.content === "" ? (
                                <div className="flex gap-1 py-1">
                                  {[0, 150, 300].map((d) => (
                                    <span
                                      key={d}
                                      className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                      style={{ animationDelay: `${d}ms` }}
                                    />
                                  ))}
                                </div>
                              ) : (
                                <>
                                  <MarkdownRenderer content={message.content} />
                                  {/* Blinking cursor — faqat streaming vaqtida */}
                                  {isStreaming && (
                                    <span className="inline-block w-[2px] h-[1em] bg-purple-400 ml-0.5 align-text-bottom animate-pulse" />
                                  )}
                                </>
                              )}
                            </>
                          ) : (
                            <p className="text-sm leading-relaxed">{message.content}</p>
                          )}
                        </div>

                        {/* Timestamp + actions */}
                        <div className={`flex items-center gap-2 mt-1.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                          {!isStreaming && (
                            <span className="text-xs text-gray-500">
                              {new Date(message.timestamp).toLocaleTimeString("uz-UZ", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          )}

                          {isStreaming && (
                            <span className="text-xs text-purple-400 animate-pulse">yozilmoqda...</span>
                          )}

                          {message.role === "assistant" && message.id !== "welcome" && !isStreaming && (
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => copyToClipboard(message.content, message.id)}
                                className="p-1 rounded-lg hover:bg-white/10 transition-all"
                                title="Nusxa olish"
                              >
                                {copiedId === message.id ? (
                                  <Check className="w-3.5 h-3.5 text-green-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                                )}
                              </button>
                              <button
                                onClick={() => toggleFavorite(message, prevMsg)}
                                className={`p-1 rounded-lg hover:bg-white/10 transition-all ${isFav ? "text-pink-400" : "text-gray-400"}`}
                                title={isFav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
                              >
                                <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-current" : ""}`} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mx-4 mb-2 flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="flex-1 text-sm text-red-300">{error}</p>
                  <button onClick={() => setError("")} className="text-xs text-gray-400 hover:text-white">✕</button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input area */}
            <div className="p-4 lg:p-6 bg-black/20 backdrop-blur-xl border-t border-purple-500/20 flex-shrink-0">
              <div className="max-w-4xl mx-auto">
                {!hasApiKey && (
                  <div className="mb-3 flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2.5">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>
                      <code className="bg-amber-500/20 px-1 rounded">.env</code> faylda{" "}
                      <code className="bg-amber-500/20 px-1 rounded">VITE_GEMINI_API_KEY</code> ni kiriting.
                    </span>
                  </div>
                )}

                <div className="flex items-end gap-3">
                  <div className="flex-1 relative">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        e.target.style.height = "auto";
                        e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={
                        isTyping
                          ? "AI yozmoqda..."
                          : currentSubject
                          ? `${currentSubject.title} haqida savol bering...`
                          : "Savolingizni yozing... (Enter — yuborish)"
                      }
                      disabled={isTyping}
                      rows={1}
                      className="w-full bg-white/5 border border-purple-500/20 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none overflow-hidden min-h-[48px] disabled:opacity-50"
                    />
                  </div>

                  {/* Stop button — streaming vaqtida */}
                  {isTyping ? (
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleStop}
                      className="p-3.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 transition-all flex-shrink-0"
                      title="To'xtatish"
                    >
                      <Square className="w-5 h-5 text-red-400 fill-current" />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSend}
                      disabled={!input.trim()}
                      className="p-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      <Send className="w-5 h-5 text-white" />
                    </motion.button>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="hidden xl:block w-72 bg-black/20 backdrop-blur-xl border-l border-purple-500/20 p-5 overflow-y-auto flex-shrink-0">
            {currentSubject && (
              <div className="mb-5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentSubject.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1">{currentSubject.title}</h3>
                <p className="text-xs text-gray-400">{currentSubject.description}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                  <h4 className="text-xs font-semibold text-white">Maslahat</h4>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Savolni aniq va batafsil yozing. Misol: "Kvadrat tenglamani yechish usullarini tushuntir"
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <h4 className="text-xs font-semibold text-white">Suhbat</h4>
                </div>
                <p className="text-sm font-semibold text-white">
                  {messages.filter((m) => m.role === "user").length} ta savol
                </p>
                <p className="text-xs text-gray-400">
                  {messages.filter((m) => m.role === "assistant" && m.id !== "welcome").length} ta javob
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-pink-400" />
                  <h4 className="text-xs font-semibold text-white">Saqlangan</h4>
                </div>
                <p className="text-sm font-semibold text-white">{favorites.length} ta javob</p>
                <p className="text-xs text-gray-400">sevimlilarga saqlangan</p>
              </div>

              {!hasApiKey && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-semibold text-amber-300">API kalit kerak</h4>
                  </div>
                  <p className="text-xs text-amber-200/70">
                    <code className="bg-amber-500/20 px-1 rounded">.env</code> faylda{" "}
                    <code className="bg-amber-500/20 px-1 rounded">VITE_GEMINI_API_KEY</code> ni kiriting.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
