import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  ListChecks,
  Map,
  Sparkles,
  Tag,
} from 'lucide-react';
import { getAdjacentTopics, getPhaseForTopic, getTopicById } from '../../data';
import { GLOSSARY_MAP } from '../../data/glossary';
import { AppView, TopicStatus } from '../../types/curriculum';
import { PHASE_ACCENT_STYLES, STATUS_META } from '../../utils/themeTokens';
import { NotionCallout } from '../ui/NotionCallout';
import { NotionToggle } from '../ui/NotionToggle';
import { RichText } from '../ui/RichText';
import { TopicIcon } from '../ui/TopicIcon';
import { LossAsymmetryCard } from '../simulators/LossAsymmetryCard';
import { InvestorContract } from './InvestorContract';
import { LessonQuiz } from './LessonQuiz';

interface LessonViewProps {
  topicId: string;
  status: TopicStatus;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  quizScore?: { score: number; total: number };
  onRecordQuizScore: (topicId: string, score: number, total: number) => void;
  onNavigate: (view: AppView) => void;
}

export function LessonView({
  topicId,
  status,
  onSetStatus,
  quizScore,
  onRecordQuizScore,
  onNavigate,
}: LessonViewProps) {
  const topic = getTopicById(topicId);
  const phase = getPhaseForTopic(topicId);
  const { prev, next } = getAdjacentTopics(topicId);

  if (!topic || !phase) {
    return (
      <div className="max-w-[740px] mx-auto px-5 py-16 text-center">
        <p className="text-sm text-[#787774]">Aula não encontrada.</p>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'roadmap' })}
          className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-[#37352F] text-white cursor-pointer"
        >
          Voltar ao Roadmap
        </button>
      </div>
    );
  }

  const accent = PHASE_ACCENT_STYLES[phase.accent];
  const openGlossaryTerm = (termId: string) =>
    onNavigate({ type: 'glossary', highlightTermId: termId });

  return (
    <article className="max-w-[760px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Back to roadmap button */}
      <button
        type="button"
        onClick={() => onNavigate({ type: 'roadmap' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#787774] dark:text-[#9A9A95] hover:text-[#37352F] dark:hover:text-[#E6E6E4] mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Voltar ao Roadmap Visual</span>
      </button>

      {/* Notion Page Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${accent.badgeBg} ${accent.badgeText}`}
          >
            <TopicIcon name={topic.iconName} className="w-5 h-5" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${accent.badgeBg} ${accent.badgeText}`}
            >
              Fase 0{phase.number} · {phase.shortTitle}
            </span>
            <span className="text-xs font-mono text-[#8A8882] dark:text-[#9A9A95]">
              Aula {String(topic.order).padStart(2, '0')}
            </span>
            {topic.stage === 2 && (
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#F1F1EF] dark:bg-[#2A2A2A] border border-[#E5E5E1] dark:border-[#363636] text-[#6B6963] dark:text-[#A8A8A3]">
                Conteúdo da Etapa 2
              </span>
            )}
          </div>
        </div>

        <h1 className="text-2xl sm:text-[34px] font-bold tracking-tight text-[#2E2C27] dark:text-[#F1F1EF] leading-[1.2]">
          {topic.title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#6B6963] dark:text-[#A8A8A3]">
          {topic.subtitle}
        </p>

        {/* Notion Page Properties Grid */}
        <div className="mt-6 pt-4 pb-4 border-y border-[#EFEFED] dark:border-[#2A2A2A] space-y-2.5 text-[13px]">
          {/* Status Row */}
          {topic.stage === 1 && (
            <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[145px_1fr] items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#8A8882] dark:text-[#8E8E89]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Status
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['not_started', 'studying', 'completed'] as TopicStatus[]).map((st) => {
                  const selected = status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onSetStatus(topic.id, st)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? STATUS_META[st].pillClass
                          : 'border-transparent text-[#8A8882] dark:text-[#8A8A85] hover:bg-[#F3F3F1] dark:hover:bg-[#262626]'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${STATUS_META[st].dotClass}`} />
                      {STATUS_META[st].label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reading Time & Branch Row */}
          <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[145px_1fr] items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[#8A8882] dark:text-[#8E8E89]">
              <Clock className="w-3.5 h-3.5" />
              Leitura estimada
            </span>
            <div className="flex items-center gap-2 text-[#37352F] dark:text-[#DCDCD8]">
              <span>{topic.readingTimeMinutes} minutos</span>
              <span className="text-[#CFCFC9] dark:text-[#444]">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-[#6B6963] dark:text-[#A1A19D]">
                <Layers className="w-3 h-3" />
                {topic.branchLabel}
              </span>
            </div>
          </div>

          {/* Key Terms Chips */}
          {topic.keyTerms.length > 0 && (
            <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[145px_1fr] items-start gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#8A8882] dark:text-[#8E8E89] pt-0.5">
                <Tag className="w-3.5 h-3.5" />
                Termos-chave
              </span>
              <div className="flex flex-wrap gap-1.5">
                {topic.keyTerms.map((termId) => {
                  const term = GLOSSARY_MAP[termId];
                  if (!term) return null;
                  return (
                    <button
                      key={termId}
                      type="button"
                      onClick={() => openGlossaryTerm(termId)}
                      className="px-2 py-0.5 rounded bg-[#F3F3F1] dark:bg-[#262626] hover:bg-[#E7F3F8] dark:hover:bg-[#1C2C38] text-[11.5px] text-[#57554F] dark:text-[#C5C5C1] hover:text-[#1D6FB8] dark:hover:text-[#73B7F0] transition-colors cursor-pointer"
                    >
                      {term.term}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* STAGE 2 PREVIEW STATE */}
      {topic.stage === 2 || !topic.content ? (
        <div className="space-y-6">
          <NotionCallout
            variant="info"
            title="Conteúdo programado para a Etapa 2"
            subtitle="Estrutura já mapeada no roadmap — aula completa será liberada após sua revisão da Etapa 1"
          >
            <p>
              Para garantir profundidade máxima em cada aula — sem resumos genéricos ou
              textos corridos — esta trilha está sendo construída em duas etapas. Todas as
              aulas completas das <strong>Fases 1 e 2</strong> já estão prontas para estudo e
              avaliação, junto com os simuladores e o glossário.
            </p>
            <p>
              Assim que você aprovar a Etapa 1, esta aula receberá explicação completa,
              analogia prática, exemplo numérico passo a passo em R$, armadilhas comuns e
              mini-quiz interativo no mesmo padrão editorial.
            </p>
          </NotionCallout>

          {topic.plannedTopics && topic.plannedTopics.length > 0 && (
            <div className="rounded-xl border border-[#EAEAE6] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-5 sm:p-6">
              <h2 className="text-[15px] font-semibold text-[#2E2C27] dark:text-[#F1F1EF] flex items-center gap-2 mb-3.5">
                <ListChecks className="w-4 h-4 text-[#787774]" />
                Ementa planejada para esta aula
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#4A4842] dark:text-[#CFCFCB]">
                {topic.plannedTopics.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#9B9A97] mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'roadmap' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#37352F] dark:bg-[#E6E6E4] text-white dark:text-[#191919] cursor-pointer"
            >
              <Map className="w-3.5 h-3.5" />
              Voltar ao Roadmap
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'simulators', tab: 'cdb-lci' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] text-[#4A4842] dark:text-[#D2D2CE] hover:bg-[#F5F5F3] dark:hover:bg-[#272727] cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" />
              Explorar Simuladores
            </button>
          </div>
        </div>
      ) : (
        /* STAGE 1 COMPLETE LESSON BODY */
        <div className="space-y-9">
          {/* Opening Lead & Learning Goals */}
          <section className="space-y-5">
            <p className="text-[16.5px] leading-[1.78] text-[#2E2C27] dark:text-[#E8E8E4] font-normal">
              <RichText text={topic.content.lead} onOpenGlossary={openGlossaryTerm} />
            </p>

            <div className="rounded-xl border border-[#EAEAE6] dark:border-[#2E2E2E] bg-[#FAFAFA] dark:bg-[#202020] p-4 sm:p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#787774] dark:text-[#9A9A95] flex items-center gap-1.5 mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                O que você vai dominar nesta aula
              </h2>
              <ul className="space-y-2 text-[14px] leading-relaxed text-[#45433E] dark:text-[#D2D2CE]">
                {topic.content.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${accent.dot}`} />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Main Explanation Sections */}
          {topic.content.sections.map((section) => (
            <section key={section.id} className="space-y-4">
              <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight text-[#2E2C27] dark:text-[#F1F1EF] pt-2 border-t border-[#F2F2EE] dark:border-[#252525]">
                {section.heading}
              </h2>

              <div className="space-y-3.5 text-[15.5px] leading-[1.78] text-[#37352F] dark:text-[#DCDCD8]">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    <RichText text={paragraph} onOpenGlossary={openGlossaryTerm} />
                  </p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-1 pt-1">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-[15px] leading-[1.72] text-[#37352F] dark:text-[#DCDCD8]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9B9A97] dark:bg-[#7A7A76] mt-[11px] shrink-0" />
                      <span>
                        {b.title && (
                          <strong className="font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
                            {b.title}:{' '}
                          </strong>
                        )}
                        <RichText text={b.text} onOpenGlossary={openGlossaryTerm} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="pt-1">
                  <div className="overflow-x-auto rounded-lg border border-[#E7E7E3] dark:border-[#2F2F2F]">
                    <table className="w-full text-left border-collapse text-[13.5px]">
                      <thead>
                        <tr className="bg-[#F7F7F5] dark:bg-[#242424] border-b border-[#E7E7E3] dark:border-[#303030]">
                          {section.table.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              className="px-3.5 py-2.5 font-semibold text-[#37352F] dark:text-[#E6E6E4] whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFEFED] dark:divide-[#2A2A2A] bg-white dark:bg-[#1D1D1D]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-[#FAFAFA] dark:hover:bg-[#232323] transition-colors"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-medium text-[#2E2C27] dark:text-[#EFEFED]'
                                    : 'text-[#52504A] dark:text-[#C8C8C4]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.table.caption && (
                    <p className="mt-1.5 text-xs text-[#8A8882] dark:text-[#8E8E89]">
                      {section.table.caption}
                    </p>
                  )}
                </div>
              )}

              {section.callout && (
                <NotionCallout
                  variant={section.callout.variant}
                  title={section.callout.title}
                >
                  {section.callout.content.map((line, lIdx) => (
                    <p key={lIdx}>
                      <RichText text={line} onOpenGlossary={openGlossaryTerm} />
                    </p>
                  ))}
                  {section.callout.formula && (
                    <pre className="mt-2 p-3.5 rounded-md bg-white dark:bg-[#191919] border border-[#E6E6E2] dark:border-[#333333] font-mono text-[13px] leading-relaxed text-[#2E2C27] dark:text-[#EFEFED] overflow-x-auto tabular-nums">
                      {section.callout.formula}
                    </pre>
                  )}
                </NotionCallout>
              )}

              {section.toggle && (
                <NotionToggle title={section.toggle.title} badge="Aprofunde">
                  {section.toggle.content.map((p, idx) => (
                    <p key={idx}>
                      <RichText text={p} onOpenGlossary={openGlossaryTerm} />
                    </p>
                  ))}
                  {section.toggle.bullets && (
                    <ul className="space-y-1.5 pt-1">
                      {section.toggle.bullets.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#9B9A97]">•</span>
                          <span>
                            <RichText text={item} onOpenGlossary={openGlossaryTerm} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </NotionToggle>
              )}
            </section>
          ))}

          {/* Practical Analogy Callout */}
          <section aria-label="Analogia prática">
            <NotionCallout
              variant="analogy"
              title={`Analogia prática: ${topic.content.analogy.title}`}
              subtitle={topic.content.analogy.subtitle}
            >
              {topic.content.analogy.paragraphs.map((p, idx) => (
                <p key={idx}>
                  <RichText text={p} onOpenGlossary={openGlossaryTerm} />
                </p>
              ))}
              <p className="pt-1 font-medium text-[#1D548A] dark:text-[#98C8F6]">
                → {topic.content.analogy.takeaway}
              </p>
            </NotionCallout>
          </section>

          {/* Real Numerical Example in R$ */}
          <section
            aria-label="Exemplo numérico real em Reais"
            className="rounded-xl border border-[#E5E5E1] dark:border-[#303030] bg-white dark:bg-[#1E1E1E] overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#F7F7F5] dark:bg-[#242424] border-b border-[#EAEAE6] dark:border-[#2F2F2F] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#2E2E2E] border border-[#E5E5E1] dark:border-[#3A3A3A] flex items-center justify-center text-[#37352F] dark:text-[#E6E6E4]">
                  <Calculator className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#787774] dark:text-[#9A9A95]">
                    Exemplo Numérico Real em R$
                  </span>
                  <h3 className="text-[15.5px] font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
                    {topic.content.numericalExample.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <p className="text-[14.5px] leading-[1.72] text-[#4A4842] dark:text-[#D2D2CE]">
                {topic.content.numericalExample.scenario}
              </p>

              {/* Collapsible Step-by-Step Resolution (Open by default so nothing is hidden, toggleable like Notion) */}
              <NotionToggle
                title="Ver resolução passo a passo na ponta do lápis"
                defaultOpen={true}
                badge={`${topic.content.numericalExample.steps.length} passos`}
              >
                <div className="space-y-3.5 pt-1 -ml-4 sm:ml-0">
                  {topic.content.numericalExample.steps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-[#EFEFED] dark:border-[#2C2C2C] bg-[#FAFAFA] dark:bg-[#232323] p-3.5"
                    >
                      <p className="text-[13px] font-semibold text-[#2E2C27] dark:text-[#EFEFED] mb-1.5">
                        {step.label}
                      </p>
                      <pre className="font-mono text-[12.5px] leading-relaxed px-3 py-2 rounded bg-white dark:bg-[#191919] border border-[#EAEAE6] dark:border-[#303030] text-[#1D6FB8] dark:text-[#7AC0FA] whitespace-pre-wrap tabular-nums">
                        {step.calculation}
                      </pre>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#5C5A54] dark:text-[#B8B8B3]">
                        {step.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </NotionToggle>

              {/* Final Highlighted Result */}
              <div className="rounded-lg bg-[#EDF3EC] dark:bg-[#1B2A20] border border-[#D3E5D1] dark:border-[#2C4534] p-4">
                <p className="text-[13.5px] font-semibold text-[#225C36] dark:text-[#8CD9A5]">
                  Resultado na prática: {topic.content.numericalExample.result}
                </p>
                <p className="mt-1 text-[13px] text-[#356847] dark:text-[#A9D9B8]">
                  {topic.content.numericalExample.takeaway}
                </p>
              </div>

              {topic.content.numericalExample.extraToggle && (
                <NotionToggle
                  title={topic.content.numericalExample.extraToggle.title}
                  badge="Extra"
                >
                  {topic.content.numericalExample.extraToggle.content.map((p, i) => (
                    <p key={i}>
                      <RichText text={p} onOpenGlossary={openGlossaryTerm} />
                    </p>
                  ))}
                  {topic.content.numericalExample.extraToggle.bullets && (
                    <ul className="space-y-1.5 pt-1">
                      {topic.content.numericalExample.extraToggle.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#9B9A97]">•</span>
                          <span>
                            <RichText text={b} onOpenGlossary={openGlossaryTerm} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </NotionToggle>
              )}
            </div>
          </section>

          {/* Embedded Contextual Interactive Widget: Loss Asymmetry (Lesson 3) */}
          {topic.id === 'juros-simples-compostos' && <LossAsymmetryCard compact />}

          {/* Contextual Simulator Links */}
          {topic.content.simulatorLinks && topic.content.simulatorLinks.length > 0 && (
            <section aria-label="Simulador recomendado" className="space-y-2.5">
              {topic.content.simulatorLinks.map((sim, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      type: 'simulators',
                      tab: sim.tab,
                      preset: sim.preset,
                    })
                  }
                  className="w-full group rounded-xl border border-[#DCEAF3] dark:border-[#2A3F52] bg-[#F4F9FC] dark:bg-[#1B252E] hover:bg-[#EAF4FA] dark:hover:bg-[#202E3A] p-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-white dark:bg-[#243442] border border-[#D4E6F2] dark:border-[#324B61] text-[#1D6FB8] dark:text-[#73B7F0] flex items-center justify-center shrink-0">
                      <Calculator className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#1D548A] dark:text-[#98C8F6]">
                        {sim.label}
                      </p>
                      <p className="text-xs text-[#556B7E] dark:text-[#A4BBCF] mt-0.5 leading-relaxed">
                        {sim.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1D6FB8] dark:text-[#73B7F0] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </section>
          )}

          {/* Common Beginner Pitfalls Callout */}
          <section aria-label="Armadilhas comuns de iniciantes">
            <NotionCallout
              variant="warning"
              title="Armadilhas comuns de iniciantes neste tema"
              subtitle="Erros reais que custam dinheiro — e como evitar cada um"
            >
              <div className="space-y-3.5 pt-1">
                {topic.content.pitfalls.map((pitfall, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-white/80 dark:bg-[#1E1A14]/80 border border-[#EEDBB3] dark:border-[#443621] p-3.5 space-y-1.5"
                  >
                    <h4 className="text-[14px] font-semibold text-[#8A500D] dark:text-[#F0CB85]">
                      {idx + 1}. {pitfall.title}
                    </h4>
                    <p className="text-[13.5px] leading-relaxed text-[#574936] dark:text-[#D5C9B4]">
                      <strong className="font-semibold">O erro:</strong>{' '}
                      <RichText text={pitfall.mistake} onOpenGlossary={openGlossaryTerm} />
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-[#37352F] dark:text-[#E2DFD9]">
                      <strong className="font-semibold text-[#2B7344] dark:text-[#6EC58B]">
                        Como evitar:
                      </strong>{' '}
                      <RichText text={pitfall.howToAvoid} onOpenGlossary={openGlossaryTerm} />
                    </p>
                  </div>
                ))}
              </div>
            </NotionCallout>
          </section>

          {/* Interactive Mini-Quiz */}
          <LessonQuiz
            key={topic.id}
            topicId={topic.id}
            questions={topic.content.quiz}
            previousScore={quizScore}
            onCompleteQuiz={(score, total) => onRecordQuizScore(topic.id, score, total)}
            onMarkLessonCompleted={() => onSetStatus(topic.id, 'completed')}
            isLessonCompleted={status === 'completed'}
          />

          {/* Interactive Investor Contract (Lesson 8 — Cap. 8 Jason Zweig) */}
          {topic.id === 'perfil-objetivos' && <InvestorContract />}

          {/* Key Takeaways */}
          <section className="rounded-xl border border-[#EAEAE6] dark:border-[#2E2E2E] bg-white dark:bg-[#202020] p-5">
            <h3 className="text-sm font-bold text-[#2E2C27] dark:text-[#F1F1EF] flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#2383E2] dark:text-[#6EB2F2]" />
              Resumo para levar com você
            </h3>
            <ul className="space-y-2 text-[14px] text-[#4A4842] dark:text-[#D2D2CE]">
              {topic.content.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2B7344] dark:text-[#6EC58B] mt-0.5 shrink-0" />
                  <span>
                    <RichText text={point} onOpenGlossary={openGlossaryTerm} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Navigation */}
      <footer className="mt-12 pt-6 border-t border-[#EFEFED] dark:border-[#2A2A2A] grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'lesson', topicId: prev.id })}
            className="group p-4 rounded-xl border border-[#E8E8E4] dark:border-[#2E2E2E] hover:bg-[#FAFAFA] dark:hover:bg-[#232323] text-left transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8A8882] dark:text-[#8E8E89]">
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              Aula anterior
            </span>
            <p className="mt-1 text-[13.5px] font-semibold text-[#2E2C27] dark:text-[#EFEFED] truncate">
              {prev.order}. {prev.shortTitle}
            </p>
          </button>
        ) : (
          <div />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'lesson', topicId: next.id })}
            className="group p-4 rounded-xl border border-[#E8E8E4] dark:border-[#2E2E2E] hover:bg-[#FAFAFA] dark:hover:bg-[#232323] text-right transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center justify-end gap-1 text-[11px] font-medium text-[#8A8882] dark:text-[#8E8E89]">
              Próxima aula
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <p className="mt-1 text-[13.5px] font-semibold text-[#2E2C27] dark:text-[#EFEFED] truncate">
              {next.order}. {next.shortTitle}
              {next.stage === 2 ? ' (Etapa 2)' : ''}
            </p>
          </button>
        ) : (
          <div />
        )}
      </footer>
    </article>
  );
}
