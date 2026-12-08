import { useCallback, useEffect, useState } from 'react';
import { GlossaryView } from './components/glossary/GlossaryView';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { LessonView } from './components/lesson/LessonView';
import { RoadmapView } from './components/roadmap/RoadmapView';
import { QuickSearchModal } from './components/search/QuickSearchModal';
import { SimulatorsView } from './components/simulators/SimulatorsView';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { AppView, SimulatorTab } from './types/curriculum';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    getStatus,
    setStatus,
    cycleStatus,
    recordQuizScore,
    markVisited,
    resetProgress,
    stats,
    nextRecommendedTopic,
  } = useProgress();

  const [currentView, setCurrentView] = useState<AppView>({ type: 'roadmap' });
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useCallback(
    (view: AppView) => {
      setCurrentView(view);
      if (view.type === 'lesson') {
        markVisited(view.topicId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [markVisited]
  );

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectSimulatorTab = (tab: SimulatorTab) => {
    setCurrentView({ type: 'simulators', tab });
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-[#191919] text-[#37352F] dark:text-[#E6E6E4]">
      <Sidebar
        currentView={currentView}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        getStatus={getStatus}
        stats={stats}
        theme={theme}
        onToggleTheme={toggleTheme}
        onResetProgress={resetProgress}
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          currentView={currentView}
          onNavigate={navigate}
          onOpenSearch={() => setIsSearchOpen(true)}
          isDesktopSidebarOpen={isDesktopSidebarOpen}
          onToggleDesktopSidebar={() => setIsDesktopSidebarOpen((prev) => !prev)}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          getStatus={getStatus}
          onSetStatus={setStatus}
        />

        <main className="flex-1">
          {currentView.type === 'roadmap' && (
            <RoadmapView
              onNavigate={navigate}
              getStatus={getStatus}
              onCycleStatus={cycleStatus}
              quizScores={progress.quizScores}
              stats={stats}
              nextRecommendedTopic={nextRecommendedTopic}
            />
          )}

          {currentView.type === 'lesson' && (
            <LessonView
              topicId={currentView.topicId}
              status={getStatus(currentView.topicId)}
              onSetStatus={setStatus}
              quizScore={progress.quizScores[currentView.topicId]}
              onRecordQuizScore={recordQuizScore}
              onNavigate={navigate}
            />
          )}

          {currentView.type === 'simulators' && (
            <SimulatorsView
              activeTab={currentView.tab}
              preset={currentView.preset}
              isDark={theme === 'dark'}
              onSelectTab={handleSelectSimulatorTab}
              onNavigate={navigate}
            />
          )}

          {currentView.type === 'glossary' && (
            <GlossaryView
              highlightTermId={currentView.highlightTermId}
              onNavigate={navigate}
            />
          )}
        </main>
      </div>

      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
