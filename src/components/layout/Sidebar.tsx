import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  Calculator,
  ChevronDown,
  ChevronRight,
  Compass,
  Map,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getPhaseForTopic, PHASES } from '../../data';
import { AppView, TopicStatus } from '../../types/curriculum';
import { PHASE_ACCENT_STYLES, STATUS_META } from '../../utils/themeTokens';
import { ThemeMode } from '../../hooks/useTheme';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  getStatus: (topicId: string) => TopicStatus;
  stats: {
    totalTopics: number;
    completed: number;
    studying: number;
    overallPct: number;
    stage1Total: number;
    stage1Completed: number;
    stage1Pct: number;
    byPhase: Record<
      string,
      { total: number; completed: number; studying: number; pct: number }
    >;
  };
  theme: ThemeMode;
  onToggleTheme: () => void;
  onResetProgress: () => void;
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  currentView,
  onNavigate,
  onOpenSearch,
  getStatus,
  stats,
  theme,
  onToggleTheme,
  onResetProgress,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>({
    'fase-1': true,
    'fase-2': true,
    'fase-3': false,
    'fase-4': false,
    'fase-5': false,
  });
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (currentView.type !== 'lesson') return;
    const phase = getPhaseForTopic(currentView.topicId);
    if (phase) {
      setExpandedPhases((prev) =>
        prev[phase.id] ? prev : { ...prev, [phase.id]: true }
      );
    }
  }, [currentView]);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases((prev) => ({ ...prev, [phaseId]: !prev[phaseId] }));
  };

  const handleNav = (view: AppView) => {
    onNavigate(view);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#F7F7F5] dark:bg-[#202020] border-r border-[#E9E9E7] dark:border-[#2C2C2C] text-[#37352F] dark:text-[#DCDCD8] select-none">
      {/* Workspace Header */}
      <div className="h-12 px-3.5 flex items-center justify-between border-b border-[#ECECE9] dark:border-[#2A2A2A] shrink-0">
        <button
          type="button"
          onClick={() => handleNav({ type: 'roadmap' })}
          className="flex items-center gap-2 min-w-0 text-left hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="w-6 h-6 rounded-md bg-[#37352F] dark:bg-[#E6E6E4] text-white dark:text-[#191919] flex items-center justify-center shrink-0">
            <Compass className="w-3.5 h-3.5" />
          </span>
          <span className="font-semibold text-[13.5px] tracking-tight truncate">
            Trilha do Investidor
          </span>
          <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#EAEAE6] dark:bg-[#2E2E2E] text-[#6B6963] dark:text-[#A1A19D] shrink-0">
            BR
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1 rounded hover:bg-[#EAEAE6] dark:hover:bg-[#2D2D2D] text-[#787774]"
          aria-label="Fechar menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Search Button */}
      <div className="px-3 pt-3 pb-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onOpenSearch();
          }}
          className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border border-[#E5E5E1] dark:border-[#323232] bg-white dark:bg-[#262626] hover:bg-[#FBFBFA] dark:hover:bg-[#2C2C2C] text-xs text-[#787774] dark:text-[#A1A19D] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Buscar aulas e termos...</span>
          </span>
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#333333] text-[#6B6963] dark:text-[#B5B5B0] shrink-0">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Primary Navigation */}
      <nav className="px-2 pb-2 space-y-0.5 shrink-0" aria-label="Navegação principal">
        <SidebarNavButton
          active={currentView.type === 'roadmap'}
          icon={<Map className="w-4 h-4" />}
          label="Roadmap Visual"
          onClick={() => handleNav({ type: 'roadmap' })}
        />
        <SidebarNavButton
          active={currentView.type === 'simulators'}
          icon={<Calculator className="w-4 h-4" />}
          label="Simuladores"
          badge="4"
          onClick={() => handleNav({ type: 'simulators', tab: 'compound' })}
        />
        <SidebarNavButton
          active={currentView.type === 'glossary'}
          icon={<BookMarked className="w-4 h-4" />}
          label="Glossário BR"
          onClick={() => handleNav({ type: 'glossary' })}
        />
      </nav>

      {/* Progress Summary Card */}
      <div className="mx-3 mb-3 p-3 rounded-lg bg-white dark:bg-[#252525] border border-[#EAEAE6] dark:border-[#303030] shrink-0">
        <div className="flex items-center justify-between text-[11.5px] mb-1.5">
          <span className="font-medium text-[#57554F] dark:text-[#C5C5C1]">
            Progresso da Trilha
          </span>
          <span className="font-mono font-semibold text-[#37352F] dark:text-[#E6E6E4] tabular-nums">
            {stats.overallPct}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#EFEFED] dark:bg-[#333333] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#2383E2] dark:bg-[#5BA4EE] transition-all duration-300"
            style={{ width: `${stats.overallPct}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[#787774] dark:text-[#9A9A95] tabular-nums">
          <span>
            {stats.completed}/{stats.totalTopics} concluídas
          </span>
          <span>Etapa 1: {stats.stage1Completed}/{stats.stage1Total}</span>
        </div>
      </div>

      {/* Scrollable Curriculum Tree */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        <div className="px-2 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#9B9A97] dark:text-[#7A7A76]">
          Fases do Roadmap
        </div>

        <div className="space-y-1">
          {PHASES.map((phase) => {
            const isExpanded = expandedPhases[phase.id] ?? false;
            const accent = PHASE_ACCENT_STYLES[phase.accent];
            const phaseStats = stats.byPhase[phase.id];

            return (
              <div key={phase.id}>
                <button
                  type="button"
                  onClick={() => togglePhase(phase.id)}
                  className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-[#ECECE8] dark:hover:bg-[#2B2B2B] text-left transition-colors cursor-pointer group"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[#9B9A97] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[#9B9A97] shrink-0" />
                  )}
                  <span className={`w-2 h-2 rounded-full shrink-0 ${accent.dot}`} />
                  <span className="text-[12.5px] font-medium truncate flex-1 text-[#37352F] dark:text-[#E2E2DE]">
                    F{phase.number}. {phase.shortTitle}
                  </span>
                  {phase.stage === 2 ? (
                    <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-[#EAEAE6] dark:bg-[#2F2F2F] text-[#787774] dark:text-[#9A9A95] shrink-0">
                      Et. 2
                    </span>
                  ) : (
                    <span className="text-[10.5px] font-mono text-[#8A8882] dark:text-[#8E8E89] tabular-nums shrink-0">
                      {phaseStats.completed}/{phaseStats.total}
                    </span>
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-0.5 ml-3.5 pl-2.5 border-l border-[#E6E6E2] dark:border-[#303030] space-y-0.5">
                    {phase.topics.map((topic) => {
                      const status = getStatus(topic.id);
                      const isActive =
                        currentView.type === 'lesson' &&
                        currentView.topicId === topic.id;

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() =>
                            handleNav({ type: 'lesson', topicId: topic.id })
                          }
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-[12.5px] transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#E9E9E5] dark:bg-[#2E2E2E] font-medium text-[#2F2D28] dark:text-white'
                              : 'text-[#5C5A54] dark:text-[#B4B4AE] hover:bg-[#EFEFED] dark:hover:bg-[#292929]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${STATUS_META[status].dotClass}`}
                            title={STATUS_META[status].label}
                          />
                          <span className="truncate flex-1">{topic.shortTitle}</span>
                          {topic.stage === 2 && (
                            <span className="w-1.5 h-1.5 rounded-xs border border-[#B5B4B0] dark:border-[#666] shrink-0" title="Conteúdo da Etapa 2" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-2.5 border-t border-[#EAEAE6] dark:border-[#2C2C2C] flex items-center justify-between gap-1 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#6B6963] dark:text-[#A8A8A3] hover:bg-[#EAEAE6] dark:hover:bg-[#2C2C2C] transition-colors cursor-pointer"
          title="Alternar tema claro/escuro"
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>Modo escuro</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>Modo claro</span>
            </>
          )}
        </button>

        {stats.completed > 0 || stats.studying > 0 ? (
          confirmReset ? (
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              onMouseLeave={() => setConfirmReset(false)}
              className="px-2 py-1 rounded text-[11px] font-medium bg-[#FDEBEC] dark:bg-[#3A2224] text-[#B8403A] dark:text-[#F08D88] cursor-pointer"
            >
              Confirmar?
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="p-1.5 rounded-md text-[#8A8882] hover:text-[#37352F] dark:hover:text-[#E6E6E4] hover:bg-[#EAEAE6] dark:hover:bg-[#2C2C2C] transition-colors cursor-pointer"
              title="Zerar progresso salvo"
              aria-label="Zerar progresso salvo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )
        ) : null}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 self-start h-screen overflow-hidden transition-[width] duration-200 ${
          isDesktopOpen ? 'w-[272px]' : 'w-0'
        }`}
      >
        <div className="w-[272px] h-full">{sidebarContent}</div>
      </aside>

      {/* Mobile slide-over drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[285px] max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

function SidebarNavButton({
  active,
  icon,
  label,
  badge,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] transition-colors cursor-pointer ${
        active
          ? 'bg-[#E9E9E5] dark:bg-[#2D2D2D] font-medium text-[#2E2C27] dark:text-white'
          : 'text-[#57554F] dark:text-[#B4B4AE] hover:bg-[#EFEFED] dark:hover:bg-[#292929]'
      }`}
    >
      <span className="text-[#787774] dark:text-[#9A9A95] shrink-0">{icon}</span>
      <span className="flex-1 text-left truncate">{label}</span>
      {badge && (
        <span className="text-[10.5px] font-mono px-1.5 py-0.2 rounded bg-[#EAEAE6] dark:bg-[#333333] text-[#787774] dark:text-[#A1A19D]">
          {badge}
        </span>
      )}
    </button>
  );
}
