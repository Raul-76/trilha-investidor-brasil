import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Circle,
  Clock,
  Filter,
  Sparkles,
} from 'lucide-react';
import { PHASES } from '../../data';
import { AppView, Phase, Topic, TopicStatus } from '../../types/curriculum';
import { PHASE_ACCENT_STYLES, STATUS_META } from '../../utils/themeTokens';
import { TopicIcon } from '../ui/TopicIcon';

type FilterMode = 'all' | TopicStatus;

interface RoadmapViewProps {
  onNavigate: (view: AppView) => void;
  getStatus: (topicId: string) => TopicStatus;
  onCycleStatus: (topicId: string) => void;
  quizScores: Record<string, { score: number; total: number }>;
  stats: {
    totalTopics: number;
    completed: number;
    studying: number;
    notStarted: number;
    overallPct: number;
    stage1Total: number;
    stage1Completed: number;
    stage1Pct: number;
    byPhase: Record<
      string,
      { total: number; completed: number; studying: number; pct: number }
    >;
  };
  nextRecommendedTopic: Topic;
}

export function RoadmapView({
  onNavigate,
  getStatus,
  onCycleStatus,
  quizScores,
  stats,
  nextRecommendedTopic,
}: RoadmapViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filterMatches = (topic: Topic) => {
    if (filter === 'all') return true;
    return getStatus(topic.id) === filter;
  };

  const visibleCount = PHASES.reduce(
    (acc, phase) => acc + phase.topics.filter(filterMatches).length,
    0
  );

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Editorial Notion Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#F3F3F1] dark:bg-[#252525] border border-[#E8E8E4] dark:border-[#323232] text-xs font-medium text-[#57554F] dark:text-[#B4B4AE] mb-4">
          <BookOpen className="w-3.5 h-3.5 text-[#2383E2] dark:text-[#6EB2F2]" />
          <span>Guia Interativo para Iniciantes · Mercado Brasileiro</span>
        </div>

        <h1 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#2E2C27] dark:text-[#F1F1EF] leading-[1.18]">
          Roadmap de Investimentos no Brasil
        </h1>
        <p className="mt-3 text-[15.5px] sm:text-base leading-relaxed text-[#6B6963] dark:text-[#A8A8A3] max-w-[700px]">
          Uma trilha visual de ponta a ponta em 5 fases para você sair do zero com clareza
          técnica, contas reais em Reais (R$) e zero economês. Clique em qualquer tópico para
          abrir a aula completa.
        </p>

        {/* Action & Progress Strip */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Overall Progress Card */}
          <div className="md:col-span-7 rounded-xl border border-[#E9E9E5] dark:border-[#2E2E2E] bg-[#FAFAFA] dark:bg-[#202020] p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#8A8882] dark:text-[#8E8E89]">
                  Seu avanço geral
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold tabular-nums text-[#2E2C27] dark:text-[#F1F1EF]">
                    {stats.completed}
                    <span className="text-base font-normal text-[#8A8882] dark:text-[#8E8E89]">
                      /{stats.totalTopics} aulas
                    </span>
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#E7F3F8] dark:bg-[#1C2C38] text-[#1D6FB8] dark:text-[#73B7F0] tabular-nums">
                    {stats.overallPct}% completo
                  </span>
                </div>
              </div>
              <div className="text-right text-xs text-[#787774] dark:text-[#9A9A95] tabular-nums">
                <div>
                  Fases 1 e 2:{' '}
                  <strong className="text-[#37352F] dark:text-[#E6E6E4]">
                    {stats.stage1Completed}/{stats.stage1Total}
                  </strong>
                </div>
                <div className="mt-0.5">{stats.studying} em andamento</div>
              </div>
            </div>

            <div className="mt-3.5 h-2 w-full rounded-full bg-[#EAEAE6] dark:bg-[#2E2E2E] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2383E2] dark:bg-[#5BA4EE] transition-all duration-300"
                style={{ width: `${stats.overallPct}%` }}
              />
            </div>

            {/* Phase mini indicators */}
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {PHASES.map((phase) => {
                const pStats = stats.byPhase[phase.id];
                const accent = PHASE_ACCENT_STYLES[phase.accent];
                return (
                  <a
                    key={phase.id}
                    href={`#${phase.id}`}
                    className="group block"
                    title={`Ir para Fase ${phase.number}: ${phase.title}`}
                  >
                    <div className="flex items-center justify-between text-[10.5px] text-[#787774] dark:text-[#9A9A95] mb-1 group-hover:text-[#37352F] dark:group-hover:text-white transition-colors">
                      <span className="font-medium">F{phase.number}</span>
                      <span className="font-mono tabular-nums">
                        {pStats.completed}/{pStats.total}
                      </span>
                    </div>
                    <div className="h-1 rounded-full bg-[#E8E8E4] dark:bg-[#2E2E2E] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${accent.bar} transition-all duration-300`}
                        style={{ width: `${pStats.pct}%` }}
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Next Lesson + Simulators Shortcut Card */}
          <div className="md:col-span-5 rounded-xl border border-[#E9E9E5] dark:border-[#2E2E2E] bg-white dark:bg-[#202020] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#2383E2] dark:text-[#6EB2F2]">
                <Sparkles className="w-3.5 h-3.5" />
                {stats.completed === 0 && stats.studying === 0
                  ? 'Por onde começar'
                  : 'Próximo passo sugerido'}
              </span>
              <h2 className="mt-1 text-[15px] font-semibold text-[#2E2C27] dark:text-[#F1F1EF] leading-snug">
                {nextRecommendedTopic.title}
              </h2>
              <p className="mt-1 text-xs text-[#787774] dark:text-[#9A9A95] line-clamp-2">
                {nextRecommendedTopic.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'lesson', topicId: nextRecommendedTopic.id })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#37352F] hover:bg-[#262520] dark:bg-[#E6E6E4] dark:hover:bg-white text-white dark:text-[#191919] transition-colors cursor-pointer"
              >
                <span>Abrir aula</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'simulators', tab: 'compound' })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] text-[#4A4842] dark:text-[#D2D2CE] hover:bg-[#F5F5F3] dark:hover:bg-[#2A2A2A] transition-colors cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Simuladores</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="mb-8 pb-4 border-b border-[#EFEFED] dark:border-[#282828] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8A8882] dark:text-[#8E8E89] mr-1">
            <Filter className="w-3.5 h-3.5" />
            Status:
          </span>
          {(
            [
              { key: 'all', label: 'Todos', count: stats.totalTopics },
              { key: 'not_started', label: 'Não iniciados', count: stats.notStarted },
              { key: 'studying', label: 'Estudando', count: stats.studying },
              { key: 'completed', label: 'Concluídos', count: stats.completed },
            ] as { key: FilterMode; label: string; count: number }[]
          ).map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#37352F] text-white border-[#37352F] dark:bg-[#E6E6E4] dark:text-[#191919] dark:border-[#E6E6E4]'
                    : 'bg-white dark:bg-[#202020] text-[#5C5A54] dark:text-[#B4B4AE] border-[#E6E6E2] dark:border-[#303030] hover:bg-[#F5F5F3] dark:hover:bg-[#292929]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-[10.5px] tabular-nums ${
                    active ? 'opacity-80' : 'text-[#9B9A97]'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#8A8882] dark:text-[#8A8A85]">
          Dica: clique no marcador de status do card para alternar rápido o progresso.
        </p>
      </div>

      {/* Empty Filter State */}
      {visibleCount === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFDFDB] dark:border-[#343434] p-10 text-center">
          <p className="text-sm font-medium text-[#37352F] dark:text-[#E6E6E4]">
            Nenhum tópico encontrado com o filtro selecionado.
          </p>
          <p className="text-xs text-[#787774] dark:text-[#9A9A95] mt-1">
            Marque aulas como “Estudando” ou “Concluído” para acompanhá-las por aqui.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 px-3.5 py-1.5 rounded-md text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] hover:bg-[#F5F5F3] dark:hover:bg-[#272727] cursor-pointer"
          >
            Mostrar todas as fases
          </button>
        </div>
      ) : (
        /* Connected 5-Phase Roadmap Canvas */
        <div className="relative">
          {PHASES.map((phase, phaseIndex) => {
            const visibleTopics = phase.topics.filter(filterMatches);
            if (visibleTopics.length === 0) return null;

            const isLastVisiblePhase = PHASES.slice(phaseIndex + 1).every(
              (p) => p.topics.filter(filterMatches).length === 0
            );

            return (
              <PhaseSection
                key={phase.id}
                phase={phase}
                topics={visibleTopics}
                phaseStats={stats.byPhase[phase.id]}
                isLast={isLastVisiblePhase}
                getStatus={getStatus}
                onCycleStatus={onCycleStatus}
                quizScores={quizScores}
                onOpenTopic={(topicId) => onNavigate({ type: 'lesson', topicId })}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface PhaseSectionProps {
  phase: Phase;
  topics: Topic[];
  phaseStats: { total: number; completed: number; studying: number; pct: number };
  isLast: boolean;
  getStatus: (topicId: string) => TopicStatus;
  onCycleStatus: (topicId: string) => void;
  quizScores: Record<string, { score: number; total: number }>;
  onOpenTopic: (topicId: string) => void;
}

function PhaseSection({
  phase,
  topics,
  phaseStats,
  isLast,
  getStatus,
  onCycleStatus,
  quizScores,
  onOpenTopic,
}: PhaseSectionProps) {
  const accent = PHASE_ACCENT_STYLES[phase.accent];

  return (
    <section id={phase.id} className="relative scroll-mt-20">
      {/* Phase Milestone Header Card */}
      <div
        className={`relative z-10 rounded-xl border ${accent.border} ${accent.softBg} p-4 sm:p-5 transition-colors`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold ${accent.badgeBg} ${accent.badgeText}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                Fase 0{phase.number}
              </span>

              {phase.stage === 2 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/80 dark:bg-[#262626] border border-[#E5E5E1] dark:border-[#383838] text-[#787774] dark:text-[#A8A8A3]">
                  Conteúdo da Etapa 2
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-[19px] font-bold text-[#2E2C27] dark:text-[#F1F1EF] tracking-tight">
              {phase.title}
            </h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#615F59] dark:text-[#A8A8A3] max-w-[680px]">
              {phase.description}
            </p>
          </div>

          <div className="sm:w-44 shrink-0 sm:text-right">
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
              <span className="text-xs font-medium text-[#57554F] dark:text-[#C5C5C1] tabular-nums">
                {phaseStats.completed} de {phaseStats.total} concluídas
              </span>
              <span className="font-mono text-[11px] text-[#8A8882] dark:text-[#9A9A95] tabular-nums">
                {phaseStats.pct}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/80 dark:bg-[#2A2A2A] overflow-hidden border border-black/5 dark:border-white/5">
              <div
                className={`h-full rounded-full ${accent.bar} transition-all duration-300`}
                style={{ width: `${phaseStats.pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP BRANCHING ROADMAP (lg+) */}
      <div className="hidden lg:block relative py-6">
        {/* Central spine line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#DFDFDB] dark:bg-[#323232]"
          aria-hidden="true"
        />

        <div className="space-y-4">
          {topics.map((topic, index) => {
            const isLeft = index % 2 === 0;
            const status = getStatus(topic.id);
            const quiz = quizScores[topic.id];

            return (
              <div
                key={topic.id}
                className="relative grid grid-cols-[1fr_64px_1fr] items-center"
              >
                {/* Left slot */}
                <div className="flex justify-end">
                  {isLeft && (
                    <div className="w-full max-w-[440px]">
                      <RoadmapNodeCard
                        topic={topic}
                        phase={phase}
                        status={status}
                        quiz={quiz}
                        onOpen={() => onOpenTopic(topic.id)}
                        onCycleStatus={() => onCycleStatus(topic.id)}
                      />
                    </div>
                  )}
                </div>

                {/* Center junction & horizontal branch connector */}
                <div className="relative flex items-center justify-center h-full">
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 h-px bg-[#D7D7D2] dark:bg-[#3A3A3A] ${
                      isLeft ? 'left-0 right-1/2' : 'left-1/2 right-0'
                    }`}
                  />
                  <span
                    className={`relative z-10 w-6 h-6 rounded-full border-2 border-white dark:border-[#191919] flex items-center justify-center text-[10px] font-mono font-semibold tabular-nums shadow-xs ${
                      status === 'completed'
                        ? 'bg-[#2F854D] text-white dark:bg-[#4FA970] dark:text-[#111]'
                        : status === 'studying'
                          ? 'bg-[#D28A1C] text-white dark:bg-[#E5B45B] dark:text-[#111]'
                          : `${accent.badgeBg} ${accent.badgeText}`
                    }`}
                  >
                    {topic.order}
                  </span>
                </div>

                {/* Right slot */}
                <div className="flex justify-start">
                  {!isLeft && (
                    <div className="w-full max-w-[440px]">
                      <RoadmapNodeCard
                        topic={topic}
                        phase={phase}
                        status={status}
                        quiz={quiz}
                        onOpen={() => onOpenTopic(topic.id)}
                        onCycleStatus={() => onCycleStatus(topic.id)}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET VERTICAL TIMELINE (< lg) */}
      <div className="lg:hidden relative pl-6 py-4 space-y-3">
        <div
          className="absolute left-[11px] top-0 bottom-0 w-px bg-[#DFDFDB] dark:bg-[#323232]"
          aria-hidden="true"
        />
        {topics.map((topic) => {
          const status = getStatus(topic.id);
          const quiz = quizScores[topic.id];
          return (
            <div key={topic.id} className="relative">
              <span
                className={`absolute -left-6 top-5 w-[22px] h-[22px] rounded-full border-2 border-white dark:border-[#191919] flex items-center justify-center text-[9.5px] font-mono font-semibold tabular-nums ${
                  status === 'completed'
                    ? 'bg-[#2F854D] text-white'
                    : status === 'studying'
                      ? 'bg-[#D28A1C] text-white'
                      : `${accent.badgeBg} ${accent.badgeText}`
                }`}
              >
                {topic.order}
              </span>
              <RoadmapNodeCard
                topic={topic}
                phase={phase}
                status={status}
                quiz={quiz}
                onOpen={() => onOpenTopic(topic.id)}
                onCycleStatus={() => onCycleStatus(topic.id)}
              />
            </div>
          );
        })}
      </div>

      {/* Inter-phase sequential connector */}
      {!isLast && (
        <div className="flex flex-col items-center py-1" aria-hidden="true">
          <div className="w-px h-6 bg-[#D5D5D0] dark:bg-[#363636]" />
          <div className="w-2 h-2 rounded-full border border-[#C6C6C0] dark:border-[#4A4A4A] bg-white dark:bg-[#191919]" />
          <div className="w-px h-4 bg-[#D5D5D0] dark:bg-[#363636]" />
        </div>
      )}
    </section>
  );
}

interface RoadmapNodeCardProps {
  topic: Topic;
  phase: Phase;
  status: TopicStatus;
  quiz?: { score: number; total: number };
  onOpen: () => void;
  onCycleStatus: () => void;
}

function RoadmapNodeCard({
  topic,
  phase,
  status,
  quiz,
  onOpen,
  onCycleStatus,
}: RoadmapNodeCardProps) {
  const accent = PHASE_ACCENT_STYLES[phase.accent];
  const statusInfo = STATUS_META[status];
  const isStage2 = topic.stage === 2;

  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group rounded-xl border p-4 text-left transition-all cursor-pointer ${
        isStage2
          ? 'bg-[#FBFBFA] dark:bg-[#1D1D1D] border-[#EAEAE6] dark:border-[#2C2C2C] hover:border-[#D4D4CE] dark:hover:border-[#3E3E3E]'
          : 'bg-white dark:bg-[#202020] border-[#E7E7E3] dark:border-[#2F2F2F] hover:border-[#C8C8C2] dark:hover:border-[#454545] hover:shadow-sm'
      }`}
    >
      {/* Top row: branch tag + status toggle */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${accent.badgeBg} ${accent.badgeText}`}
          >
            <TopicIcon name={topic.iconName} className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] font-medium text-[#787774] dark:text-[#9A9A95] truncate">
            {topic.branchLabel}
          </span>
        </div>

        {isStage2 ? (
          <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-[#F1F1EF] dark:bg-[#2A2A2A] text-[#787774] dark:text-[#9A9A95] border border-[#E6E6E2] dark:border-[#363636] shrink-0">
            Conteúdo da Etapa 2
          </span>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCycleStatus();
            }}
            title="Clique para alternar status (Não iniciado → Estudando → Concluído)"
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border transition-opacity hover:opacity-85 cursor-pointer shrink-0 ${statusInfo.pillClass}`}
          >
            {status === 'completed' ? (
              <CheckCircle2 className="w-3 h-3" />
            ) : (
              <Circle className="w-2.5 h-2.5 fill-current opacity-60" />
            )}
            <span>{statusInfo.shortLabel}</span>
          </button>
        )}
      </div>

      {/* Title & Subtitle */}
      <h3 className="text-[14.5px] font-semibold text-[#2E2C27] dark:text-[#EFEFED] leading-snug group-hover:text-[#1D6FB8] dark:group-hover:text-[#73B7F0] transition-colors">
        {topic.title}
      </h3>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6B6963] dark:text-[#9E9E99] line-clamp-2">
        {topic.subtitle}
      </p>

      {/* Footer Meta */}
      <div className="mt-3 pt-2.5 border-t border-[#F2F2EE] dark:border-[#2A2A2A] flex items-center justify-between text-[11.5px] text-[#8A8882] dark:text-[#8E8E89]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {topic.readingTimeMinutes} min
          </span>
          {quiz && (
            <span className="font-mono text-[11px] text-[#2B7344] dark:text-[#6EC58B]">
              Quiz {quiz.score}/{quiz.total}
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 font-medium text-[#57554F] dark:text-[#B4B4AE] group-hover:translate-x-0.5 transition-transform">
          {isStage2 ? 'Ver ementa' : 'Estudar'}
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
