import { motion } from "motion/react";
import { useNavigate } from "react-router";
import * as Icons from "lucide-react";

interface SubjectCardProps {
  subject: {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    progress: number;
  };
  index: number;
}

export default function SubjectCard({ subject, index }: SubjectCardProps) {
  const navigate = useNavigate();
  const Icon = Icons[subject.icon as keyof typeof Icons] as any;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => navigate(`/chat/${subject.id}`)}
      className="group relative bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 cursor-pointer overflow-hidden transition-all hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

      <div className="relative z-10">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-2xl transition-shadow`}>
          {Icon && <Icon className="w-7 h-7 text-white" />}
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
          {subject.title}
        </h3>

        <p className="text-sm text-gray-400">{subject.description}</p>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity -z-0" />
    </motion.div>
  );
}
