import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Beaker,
  Brain,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { Chapter } from "../data/chapters";

interface ChapterDetailProps {
  chapter: Chapter;
  onBack: () => void;
  onQuizComplete: (chapterId: string, score: number) => void;
}

type Tab = "cours" | "formules" | "quiz";

export default function ChapterDetail({
  chapter,
  onBack,
  onQuizComplete,
}: ChapterDetailProps) {
  const [activeTab, setActiveTab] = useState<Tab>("cours");
  const [expandedPoint, setExpandedPoint] = useState<number | null>(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([]);

  const tabs = [
    { id: "cours" as Tab, label: "Cours", icon: BookOpen },
    { id: "formules" as Tab, label: "Formules", icon: Beaker },
    { id: "quiz" as Tab, label: "Quiz", icon: Brain },
  ];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    const isCorrect = index === chapter.quiz[currentQuestion].correctIndex;
    if (isCorrect) setScore(score + 1);
    setAnsweredQuestions([...answeredQuestions, isCorrect]);
  };

  const nextQuestion = () => {
    if (currentQuestion < chapter.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
      const finalScore = ((score + (selectedAnswer === chapter.quiz[currentQuestion].correctIndex ? 0 : 0)) / chapter.quiz.length) * 100;
      onQuizComplete(chapter.id, finalScore);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizFinished(false);
    setAnsweredQuestions([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-50 pt-20"
    >
      {/* Header */}
      <div className={`bg-gradient-to-br ${chapter.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto px-4 py-12 sm:py-16">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-6 cursor-pointer transition-colors"
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Retour aux chapitres</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="text-5xl sm:text-6xl">{chapter.icon}</div>
            <div>
              <p className="text-white/70 text-sm font-bold uppercase tracking-wider">
                Chapitre {chapter.number}
              </p>
              <h1 className="text-3xl sm:text-4xl font-black text-white">
                {chapter.title}
              </h1>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-1 py-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "text-indigo-600"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="chapter-tab"
                    className="absolute inset-0 bg-indigo-50 rounded-xl border border-indigo-100"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <tab.icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* COURS TAB */}
          {activeTab === "cours" && (
            <motion.div
              key="cours"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Points clés à retenir
                  </h2>
                  <p className="text-sm text-gray-500">
                    Clique sur chaque point pour voir le détail
                  </p>
                </div>
              </div>

              {chapter.keyPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedPoint(expandedPoint === index ? null : index)
                    }
                    className="w-full flex items-center justify-between p-5 cursor-pointer text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${chapter.color} flex items-center justify-center text-white font-bold text-sm shadow`}
                      >
                        {index + 1}
                      </div>
                      <h3 className="font-bold text-gray-900">{point.title}</h3>
                    </div>
                    {expandedPoint === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedPoint === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0">
                          <div className="p-4 bg-gradient-to-br from-gray-50 to-indigo-50/30 rounded-xl border border-gray-100">
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                              {point.content}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* FORMULES TAB */}
          {activeTab === "formules" && (
            <motion.div
              key="formules"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Beaker className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Formules essentielles
                  </h2>
                  <p className="text-sm text-gray-500">
                    À connaître par cœur pour le bac
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {chapter.formulas.map((formula, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-lg hover:border-indigo-100 transition-all duration-300"
                    whileHover={{ y: -4 }}
                  >
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {formula.name}
                    </p>
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 mb-3 border border-indigo-100/50">
                      <p className="text-xl sm:text-2xl font-black text-indigo-700 text-center font-mono">
                        {formula.formula}
                      </p>
                    </div>
                    <p className="text-sm text-gray-500">{formula.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* QUIZ TAB */}
          {activeTab === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {!quizFinished ? (
                <div className="max-w-2xl mx-auto">
                  {/* Quiz progress */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-gray-600">
                          Question {currentQuestion + 1}/{chapter.quiz.length}
                        </span>
                        <span className="text-sm font-bold text-indigo-600">
                          Score : {score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                          animate={{
                            width: `${
                              ((currentQuestion + (selectedAnswer !== null ? 1 : 0)) /
                                chapter.quiz.length) *
                              100
                            }%`,
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Question dots */}
                  <div className="flex gap-2 mb-6 justify-center">
                    {chapter.quiz.map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          i < answeredQuestions.length
                            ? answeredQuestions[i]
                              ? "bg-green-400"
                              : "bg-red-400"
                            : i === currentQuestion
                            ? "bg-indigo-500 ring-4 ring-indigo-100"
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Question card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6 sm:p-8"
                    >
                      <div className="flex items-start gap-3 mb-6">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Brain className="w-5 h-5 text-indigo-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 leading-relaxed">
                          {chapter.quiz[currentQuestion].question}
                        </h3>
                      </div>

                      {/* Options */}
                      <div className="space-y-3">
                        {chapter.quiz[currentQuestion].options.map(
                          (option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect =
                              index === chapter.quiz[currentQuestion].correctIndex;
                            const showResult = selectedAnswer !== null;

                            return (
                              <motion.button
                                key={index}
                                onClick={() => handleAnswer(index)}
                                disabled={selectedAnswer !== null}
                                className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                                  showResult
                                    ? isCorrect
                                      ? "border-green-400 bg-green-50"
                                      : isSelected
                                      ? "border-red-400 bg-red-50"
                                      : "border-gray-100 bg-gray-50 opacity-50"
                                    : "border-gray-100 hover:border-indigo-300 hover:bg-indigo-50 bg-white"
                                }`}
                                whileHover={!showResult ? { scale: 1.02 } : {}}
                                whileTap={!showResult ? { scale: 0.98 } : {}}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                                      showResult
                                        ? isCorrect
                                          ? "bg-green-400 text-white"
                                          : isSelected
                                          ? "bg-red-400 text-white"
                                          : "bg-gray-200 text-gray-400"
                                        : "bg-gray-100 text-gray-500"
                                    }`}
                                  >
                                    {showResult ? (
                                      isCorrect ? (
                                        <CheckCircle2 className="w-5 h-5" />
                                      ) : isSelected ? (
                                        <XCircle className="w-5 h-5" />
                                      ) : (
                                        String.fromCharCode(65 + index)
                                      )
                                    ) : (
                                      String.fromCharCode(65 + index)
                                    )}
                                  </div>
                                  <span
                                    className={`font-medium ${
                                      showResult
                                        ? isCorrect
                                          ? "text-green-700"
                                          : isSelected
                                          ? "text-red-700"
                                          : "text-gray-400"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    {option}
                                  </span>
                                </div>
                              </motion.button>
                            );
                          }
                        )}
                      </div>

                      {/* Explanation */}
                      <AnimatePresence>
                        {showExplanation && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, y: 10, height: 0 }}
                            className="mt-6"
                          >
                            <div
                              className={`p-4 rounded-2xl border ${
                                selectedAnswer ===
                                chapter.quiz[currentQuestion].correctIndex
                                  ? "bg-green-50 border-green-200"
                                  : "bg-amber-50 border-amber-200"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                <Lightbulb
                                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                    selectedAnswer ===
                                    chapter.quiz[currentQuestion].correctIndex
                                      ? "text-green-500"
                                      : "text-amber-500"
                                  }`}
                                />
                                <p className="text-sm text-gray-700 leading-relaxed">
                                  {chapter.quiz[currentQuestion].explanation}
                                </p>
                              </div>
                            </div>

                            <motion.button
                              onClick={nextQuestion}
                              className="mt-4 w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 cursor-pointer"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {currentQuestion < chapter.quiz.length - 1
                                ? "Question suivante →"
                                : "Voir les résultats 🎉"}
                            </motion.button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : (
                /* Quiz Results */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto text-center"
                >
                  <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
                    <motion.div
                      className="text-7xl mb-4"
                      animate={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      {score === chapter.quiz.length
                        ? "🏆"
                        : score >= chapter.quiz.length / 2
                        ? "👏"
                        : "💪"}
                    </motion.div>

                    <h2 className="text-2xl font-black text-gray-900 mb-2">
                      {score === chapter.quiz.length
                        ? "Parfait !"
                        : score >= chapter.quiz.length / 2
                        ? "Bien joué !"
                        : "Continue tes efforts !"}
                    </h2>

                    <p className="text-gray-500 mb-6">
                      Tu as obtenu{" "}
                      <span className="font-bold text-indigo-600">
                        {score}/{chapter.quiz.length}
                      </span>{" "}
                      bonnes réponses
                    </p>

                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#f3f4f6"
                          strokeWidth="8"
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${(score / chapter.quiz.length) * 251.2} 251.2`}
                          initial={{ strokeDasharray: "0 251.2" }}
                          animate={{
                            strokeDasharray: `${(score / chapter.quiz.length) * 251.2} 251.2`,
                          }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#a855f7" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-black text-gray-900">
                          {Math.round((score / chapter.quiz.length) * 100)}%
                        </span>
                      </div>
                    </div>

                    {/* Question results */}
                    <div className="flex gap-2 justify-center mb-6">
                      {answeredQuestions.map((correct, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            correct ? "bg-green-100" : "bg-red-100"
                          }`}
                        >
                          {correct ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <motion.button
                        onClick={resetQuiz}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Recommencer
                      </motion.button>
                      <motion.button
                        onClick={onBack}
                        className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg cursor-pointer flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Sparkles className="w-4 h-4" />
                        Continuer
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
