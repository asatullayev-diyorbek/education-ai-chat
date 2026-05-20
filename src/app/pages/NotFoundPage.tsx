import { motion } from "motion/react";
import { AlertCircle, Home } from "lucide-react";
import { useNavigate } from "react-router";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white dark flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-32 h-32 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-2xl shadow-red-500/50">
          <AlertCircle className="w-16 h-16 text-white" />
        </div>

        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-white mb-4">
          Sahifa topilmadi
        </h2>

        <p className="text-gray-400 mb-8 max-w-md">
          Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki o'chirilgan.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-3 mx-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-medium shadow-lg shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/60 transition-all"
        >
          <Home className="w-5 h-5" />
          <span>Bosh sahifaga qaytish</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
