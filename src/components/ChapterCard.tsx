import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Chapter } from "../data/chapters";

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
  onClick: () => void;
  progress: number;
}

export default function ChapterCard({ chapter, index, onClick, progress }: ChapterCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onClick={onClick}
      className="group relative w-full text-left bg-white rounded-3xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Top gradient accent */}
      <div className={`h-1.5 bg-gradient-to-r ${chapter.color}`} />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${chapter.color} flex items-center justify-center text-2xl shadow-lg`}
            >
              {chapter.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Chapitre {chapter.number}
              </p>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">
                {chapter.title}
              </h3>
            </div>
          </div>
          <motion.div
            className="mt-1 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors"
            whileHover={{ scale: 1.1 }}
          >
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
          </motion.div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
          {chapter.description}
        </p>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-400">Progression</span>
            <span className="text-xs font-bold text-indigo-600">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${chapter.color} rounded-full`}
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 + 0.3, duration: 0.8 }}
            />
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-[11px] font-semibold rounded-lg">
            📝 {chapter.keyPoints.length} points clés
          </span>
          <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-[11px] font-semibold rounded-lg">
            📐 {chapter.formulas.length} formules
          </span>
          <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-[11px] font-semibold rounded-lg">
            🧠 {chapter.quiz.length} quiz
          </span>
        </div>
      </div>
    </motion.button>
  );
}
