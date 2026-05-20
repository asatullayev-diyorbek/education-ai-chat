import { motion } from "motion/react";
import { Sparkles, ArrowRight, Brain } from "lucide-react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import SubjectCard from "../components/SubjectCard";
import FeatureCard from "../components/FeatureCard";
import { subjects, features } from "../data/subjects";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <MobileMenu />

      <div className="flex-1 lg:ml-64">
        <Navbar />

        <main className="p-4 lg:p-8 pb-20 lg:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-gradient-to-br from-purple-900/30 via-purple-800/20 to-cyan-900/30 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-6 lg:p-12 mb-8 lg:mb-12 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2 mb-4 justify-center lg:justify-start"
                >
                  <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-cyan-400" />
                  <span className="text-xs lg:text-sm text-cyan-400 font-medium">Sun'iy intellekt platformasi</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent"
                >
                  AI bilan o'qish <br />yana-da oson!
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm lg:text-lg text-gray-300 mb-6 lg:mb-8 max-w-2xl mx-auto lg:mx-0"
                >
                  Sun'iy intellekt yordamida istalgan fanni o'rganing. Savol bering, tushuntirish oling va bilimingizni oshiring.
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/chat")}
                  className="group flex items-center gap-3 px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-medium shadow-lg shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/60 transition-all mx-auto lg:mx-0 text-sm lg:text-base"
                >
                  <span>Boshlash</span>
                  <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="hidden md:block"
              >
                <div className="relative w-48 h-48 lg:w-64 lg:h-64">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full blur-3xl opacity-40 animate-pulse" />
                  <div className="absolute inset-4 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-full flex items-center justify-center shadow-2xl">
                    <Brain className="w-24 h-24 lg:w-32 lg:h-32 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <section className="mb-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-between mb-6"
            >
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Fanlarni tanlang
              </h2>
              <span className="text-sm text-gray-400">{subjects.length} ta fan mavjud</span>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {subjects.map((subject, index) => (
                <SubjectCard key={subject.id} subject={subject} index={index} />
              ))}
            </div>
          </section>

          <section>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6"
            >
              Imkoniyatlar
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
