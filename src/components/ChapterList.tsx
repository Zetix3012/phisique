import { motion } from "framer-motion";
import { Search, Filter, BookOpen } from "lucide-react";
import { useState } from "react";
import ChapterCard from "./ChapterCard";
import type { Chapter } from "../data/chapters";

interface ChapterListProps {
  chapters: Chapter[];
  onChapterClick: (chapter: Chapter) => void;
  progress: Record<string, number>;
}

export default function ChapterList({
  chapters,
  onChapterClick,
  progress,
}: ChapterListProps) {
  const [search, setSearch] = useState("");

  const filtered = chapters.filter(
    (ch) =>
      ch.title.toLowerCase().includes(search.toLowerCase()) ||
      ch.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-gray-50 pt-24 pb-16" id="chapters">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-semibold text-indigo-600">
              Programme complet
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Tous les chapitres
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Clique sur un chapitre pour accéder aux fiches de cours, formules et
            quiz interactifs
          </p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto mb-10"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un chapitre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-gray-200 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-sm font-medium text-gray-900 placeholder:text-gray-400"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </motion.div>

        {/* Chapter grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((chapter, index) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                index={index}
                onClick={() => onChapterClick(chapter)}
                progress={progress[chapter.id] || 0}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">
              Aucun chapitre trouvé pour "{search}"
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-2 text-indigo-500 font-semibold hover:text-indigo-600 cursor-pointer"
            >
              Effacer la recherche
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
