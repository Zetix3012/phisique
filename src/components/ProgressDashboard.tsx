import { motion } from "framer-motion";
import { Trophy, Star, Target, TrendingUp, RotateCcw, BookOpen } from "lucide-react";
import { chapters } from "../data/chapters";

interface ProgressDashboardProps {
  progress: Record<string, number>;
  onNavigate: (section: string) => void;
  onReset: () => void;
}

export default function ProgressDashboard({
  progress,
  onNavigate,
  onReset,
}: ProgressDashboardProps) {
  const totalChapters = chapters.length;
  const completedChapters = Object.values(progress).filter((p) => p > 0).length;
  const averageScore =
    Object.values(progress).length > 0
      ? Object.values(progress).reduce((a, b) => a + b, 0) /
        Math.max(Object.values(progress).filter((p) => p > 0).length, 1)
      : 0;
  const overallProgress = (completedChapters / totalChapters) * 100;

  const getGrade = (score: number) => {
    if (score >= 90) return { label: "Excellent", emoji: "🏆", color: "text-yellow-500" };
    if (score >= 70) return { label: "Très bien", emoji: "⭐", color: "text-green-500" };
    if (score >= 50) return { label: "Bien", emoji: "👍", color: "text-blue-500" };
    if (score > 0) return { label: "À revoir", emoji: "📖", color: "text-orange-500" };
    return { label: "Non commencé", emoji: "⏳", color: "text-gray-400" };
  };

  return (
    <section className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-50 rounded-full border border-yellow-100 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-semibold text-yellow-600">
              Tableau de bord
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Ta progression
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Suis ta progression et identifie les chapitres à revoir
          </p>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: Target,
              label: "Progression",
              value: `${Math.round(overallProgress)}%`,
              color: "from-indigo-500 to-purple-500",
              bgColor: "bg-indigo-50",
              iconColor: "text-indigo-500",
            },
            {
              icon: BookOpen,
              label: "Chapitres faits",
              value: `${completedChapters}/${totalChapters}`,
              color: "from-blue-500 to-cyan-500",
              bgColor: "bg-blue-50",
              iconColor: "text-blue-500",
            },
            {
              icon: Star,
              label: "Score moyen",
              value: `${Math.round(averageScore)}%`,
              color: "from-yellow-500 to-orange-500",
              bgColor: "bg-yellow-50",
              iconColor: "text-yellow-500",
            },
            {
              icon: TrendingUp,
              label: "À revoir",
              value: `${totalChapters - completedChapters}`,
              color: "from-rose-500 to-pink-500",
              bgColor: "bg-rose-50",
              iconColor: "text-rose-500",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <div
                className={`w-10 h-10 ${stat.bgColor} rounded-xl flex items-center justify-center mb-3`}
              >
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Overall progress ring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Progress ring */}
            <div className="relative w-40 h-40 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#f3f4f6"
                  strokeWidth="6"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#progress-gradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${overallProgress * 2.639} 263.9`}
                  initial={{ strokeDasharray: "0 263.9" }}
                  animate={{
                    strokeDasharray: `${overallProgress * 2.639} 263.9`,
                  }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <defs>
                  <linearGradient
                    id="progress-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-gray-900">
                  {Math.round(overallProgress)}%
                </span>
                <span className="text-xs text-gray-500 font-medium">complété</span>
              </div>
            </div>

            {/* Message */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {overallProgress === 100
                  ? "🎉 Félicitations ! Tu as tout révisé !"
                  : overallProgress >= 50
                  ? "👏 Tu es sur la bonne voie !"
                  : overallProgress > 0
                  ? "💪 Continue comme ça !"
                  : "🚀 C'est parti ! Commence tes révisions !"}
              </h3>
              <p className="text-gray-500 mb-4">
                {overallProgress === 100
                  ? "Tu es prêt(e) pour le bac ! N'hésite pas à recommencer les quiz pour te perfectionner."
                  : `Il te reste ${
                      totalChapters - completedChapters
                    } chapitre(s) à réviser. Courage !`}
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <motion.button
                  onClick={() => onNavigate("chapters")}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 cursor-pointer text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuer les révisions
                </motion.button>
                {completedChapters > 0 && (
                  <motion.button
                    onClick={onReset}
                    className="px-5 py-2.5 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors cursor-pointer text-sm flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    Réinitialiser
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Chapter details */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Détail par chapitre
          </h3>
          {chapters.map((chapter, index) => {
            const chapterProgress = progress[chapter.id] || 0;
            const grade = getGrade(chapterProgress);

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${chapter.color} flex items-center justify-center text-xl shadow flex-shrink-0`}
                >
                  {chapter.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-gray-900 text-sm truncate">
                      {chapter.title}
                    </h4>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-lg">{grade.emoji}</span>
                      <span className={`text-xs font-bold ${grade.color}`}>
                        {grade.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${chapter.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${chapterProgress}%` }}
                        transition={{ delay: index * 0.05 + 0.3, duration: 0.8 }}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-500 w-10 text-right">
                      {Math.round(chapterProgress)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
