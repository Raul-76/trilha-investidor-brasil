import {
  ChevronRight,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
} from 'lucide-react';
import { getPhaseForTopic, getTopicById } from '../../data';
import { AppView, TopicStatus } from '../../types/curriculum';
import { STATUS_META } from '../../utils/themeTokens';
import { ThemeMode } from '../../hooks/useTheme';

interface TopbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  isDesktopSidebarOpen: boolean;
  onToggleDesktopSidebar: () => void;
  onOpenMobileSidebar: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  getStatus: (topicId: string) => TopicStatus;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
}

export function Topbar({
  currentView,
  onNavigate,
  onOpenSearch,
  isDesktopSidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  theme,
  onToggleTheme,
  getStatus,
  onSetStatus,
}: TopbarProps) {
  const activeTopic =
    currentView.type === 'lesson' ? getTopicById(currentView.topicId) : undefined;
  const activePhase =
    currentView.type === 'lesson' ? getPhaseForTopic(currentView.topicId) : undefined;
  const activeStatus = activeTopic ? getStatus(activeTopic.id) : undefined;

  return (
    <header className="sticky top-0 z-30 h-12 px-3 sm:px-5 bg-white/90 dark:bg-[#191919]/90 backdrop-blur-md border-b border-[#EFEFED] dark:border-[#262626] flex items-center justify-between gap-3">
      {/* Left: Sidebar toggles + Breadcrumbs */}
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-1.5 rounded-md text-[#6B6963] dark:text-[#A1A19D] hover:bg-[#F1F1EF] dark:hover:bg-[#272727] cursor-pointer shrink-0"
          aria-label="Abrir menu lateral"
        >
          <Menu className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleDesktopSidebar}
          className="hidden lg:inline-flex p-1.5 rounded-md text-[#787774] dark:text-[#9A9A95] hover:bg-[#F1F1EF] dark:hover:bg-[#272727] hover:text-[#37352F] dark:hover:text-[#E6E6E4] transition-colors cursor-pointer shrink-0"
          title={isDesktopSidebarOpen ? 'Recolher barra lateral' : 'Expandir barra lateral'}
          aria-label={isDesktopSidebarOpen ? 'Recolher barra lateral' : 'Expandir barra lateral'}
        >
          {isDesktopSidebarOpen ? (
            <PanelLeftClose className="w-4 h-4" />
          ) : (
            <PanelLeftOpen className="w-4 h-4" />
          )}
        </button>

        {/* Notion-style Breadcrumbs */}
        <nav
          aria-label="Navegação estrutural"
          className="flex items-center gap-1 text-[13px] text-[#787774] dark:text-[#9A9A95] min-w-0 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => onNavigate({ type: 'roadmap' })}
            className={`px-1.5 py-0.5 rounded hover:bg-[#F1F1EF] dark:hover:bg-[#272727] transition-colors truncate cursor-pointer ${
              currentView.type === 'roadmap'
                ? 'font-medium text-[#37352F] dark:text-[#E6E6E4]'
                : ''
            }`}
          >
            Roadmap
          </button>

          {currentView.type === 'lesson' && activePhase && activeTopic && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="hidden sm:inline truncate max-w-[150px] text-[#787774] dark:text-[#9A9A95]">
                Fase {activePhase.number}
              </span>
              <ChevronRight className="hidden sm:inline w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="font-medium text-[#37352F] dark:text-[#E6E6E4] truncate">
                {activeTopic.shortTitle}
              </span>
            </>
          )}

          {currentView.type === 'simulators' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="font-medium text-[#37352F] dark:text-[#E6E6E4] truncate">
                Simuladores Financeiros
              </span>
            </>
          )}

          {currentView.type === 'glossary' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="font-medium text-[#37352F] dark:text-[#E6E6E4] truncate">
                Glossário do Mercado BR
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right: Quick status selector (lesson only) + Search + Theme */}
      <div className="flex items-center gap-1.5 shrink-0">
        {activeTopic && activeStatus && activeTopic.stage === 1 && (
          <div className="hidden md:flex items-center gap-1 mr-1">
            {(['not_started', 'studying', 'completed'] as TopicStatus[]).map((st) => {
              const selected = activeStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onSetStatus(activeTopic.id, st)}
                  className={`px-2 py-1 rounded-md text-[11.5px] font-medium border transition-colors cursor-pointer ${
                    selected
                      ? STATUS_META[st].pillClass
                      : 'border-transparent text-[#8A8882] dark:text-[#8A8A85] hover:bg-[#F3F3F1] dark:hover:bg-[#262626]'
                  }`}
                >
                  {STATUS_META[st].shortLabel}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-[#6B6963] dark:text-[#A1A19D] hover:bg-[#F1F1EF] dark:hover:bg-[#272727] border border-[#E8E8E4] dark:border-[#2F2F2F] transition-colors cursor-pointer"
          title="Busca rápida (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Buscar</span>
          <kbd className="hidden sm:inline font-mono text-[10px] text-[#9B9A97]">
            Ctrl+K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="p-1.5 rounded-md text-[#6B6963] dark:text-[#A1A19D] hover:bg-[#F1F1EF] dark:hover:bg-[#272727] transition-colors cursor-pointer"
          aria-label="Alternar tema claro/escuro"
          title="Alternar tema claro/escuro"
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
}
