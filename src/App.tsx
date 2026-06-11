import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ChapterList from "./components/ChapterList";
import ChapterDetail from "./components/ChapterDetail";
import ProgressDashboard from "./components/ProgressDashboard";
import Footer from "./components/Footer";
import { chapters } from "./data/chapters";
import type { Chapter } from "./data/chapters";

type Section = "home" | "chapters" | "progress" | "chapter-detail";

export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>("home");
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [progress, setProgress] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("bac-sti2d-progress");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("bac-sti2d-progress", JSON.stringify(progress));
  }, [progress]);

  const handleNavigate = useCallback((section: string) => {
    if (section === "home" || section === "chapters" || section === "progress") {
      setCurrentSection(section as Section);
      setSelectedChapter(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleChapterClick = useCallback((chapter: Chapter) => {
    setSelectedChapter(chapter);
    setCurrentSection("chapter-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBack = useCallback(() => {
    setCurrentSection("chapters");
    setSelectedChapter(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleQuizComplete = useCallback(
    (chapterId: string, score: number) => {
      setProgress((prev) => ({
        ...prev,
        [chapterId]: Math.max(prev[chapterId] || 0, score),
      }));
    },
    []
  );

  const handleResetProgress = useCallback(() => {
    if (window.confirm("Es-tu sûr(e) de vouloir réinitialiser ta progression ?")) {
      setProgress({});
      localStorage.removeItem("bac-sti2d-progress");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onNavigate={handleNavigate}
        currentSection={
          currentSection === "chapter-detail" ? "chapters" : currentSection
        }
      />

      <AnimatePresence mode="wait">
        {currentSection === "home" && (
          <div key="home">
            <Hero onNavigate={handleNavigate} />
            <ChapterList
              chapters={chapters}
              onChapterClick={handleChapterClick}
              progress={progress}
            />
            <Footer />
          </div>
        )}

        {currentSection === "chapters" && (
          <div key="chapters">
            <ChapterList
              chapters={chapters}
              onChapterClick={handleChapterClick}
              progress={progress}
            />
            <Footer />
          </div>
        )}

        {currentSection === "chapter-detail" && selectedChapter && (
          <ChapterDetail
            key={`detail-${selectedChapter.id}`}
            chapter={selectedChapter}
            onBack={handleBack}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {currentSection === "progress" && (
          <div key="progress">
            <ProgressDashboard
              progress={progress}
              onNavigate={handleNavigate}
              onReset={handleResetProgress}
            />
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
