import { motion } from "motion/react";
import * as Icons from "lucide-react";

interface FeatureCardProps {
  feature: {
    title: string;
    description: string;
    icon: string;
    color: string;
  };
  index: number;
}

export default function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = Icons[feature.icon as keyof typeof Icons] as any;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="group relative bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 overflow-hidden hover:border-purple-500/50 transition-all"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

      <div className="relative z-10 text-center">
        <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-2xl transition-shadow`}>
          {Icon && <Icon className="w-8 h-8 text-white" />}
        </div>

        <h4 className="text-base font-semibold text-white mb-2">{feature.title}</h4>
        <p className="text-sm text-gray-400">{feature.description}</p>
      </div>

      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
