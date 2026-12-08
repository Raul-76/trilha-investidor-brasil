import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookMarked, Search } from 'lucide-react';
import { getTopicById } from '../../data';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { AppView, GlossaryCategory } from '../../types/curriculum';

interface GlossaryViewProps {
  highlightTermId?: string;
  onNavigate: (view: AppView) => void;
}

const CATEGORIES: ('Todos' | GlossaryCategory)[] = [
  'Todos',
  'Base e Matemática',
  'Mercado e Instituições',
  'Indexadores',
  'Renda Fixa',
  'Renda Variável',
  'Impostos e Custos',
];

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function GlossaryView({ highlightTermId, onNavigate }: GlossaryViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Todos' | GlossaryCategory>('Todos');

  useEffect(() => {
    if (!highlightTermId) return;
    setCategory('Todos');
    setSearch('');
    setTimeout(() => {
      const el = document.getElementById(`term-${highlightTermId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }, [highlightTermId]);

  const filteredTerms = useMemo(() => {
    const q = normalize(search.trim());
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'Todos' && item.category !== category) return false;
      if (!q) return true;
      const haystack = normalize(
        `${item.term} ${(item.aliases ?? []).join(' ')} ${item.shortDefinition} ${item.fullDefinition}`
      );
      return haystack.includes(q);
    });
  }, [search, category]);

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={() => onNavigate({ type: 'roadmap' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#787774] dark:text-[#9A9A95] hover:text-[#37352F] dark:hover:text-[#E6E6E4] mb-5 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Voltar ao Roadmap Visual</span>
      </button>

      <header className="mb-7">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#F3F3F1] dark:bg-[#252525] border border-[#E8E8E4] dark:border-[#323232] text-xs font-medium text-[#57554F] dark:text-[#B4B4AE] mb-3">
          <BookMarked className="w-3.5 h-3.5 text-[#2383E2] dark:text-[#6EB2F2]" />
          <span>{GLOSSARY_TERMS.length} termos essenciais sem economês</span>
        </div>
        <h1 className="text-2xl sm:text-[34px] font-bold tracking-tight text-[#2E2C27] dark:text-[#F1F1EF]">
          Glossário do Investidor Brasileiro
        </h1>
        <p className="mt-2 text-[15px] text-[#6B6963] dark:text-[#A8A8A3] max-w-[680px]">
          Tradução clara das siglas e expressões do mercado brasileiro — todos os termos
          também aparecem em tooltips interativos ao longo das aulas.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#E5E5E1] dark:border-[#323232] bg-white dark:bg-[#202020]">
          <Search className="w-4 h-4 text-[#8A8882] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filtrar termo (ex: CDI, FGC, liquidez, IPCA, IOF...)"
            className="flex-1 bg-transparent text-sm text-[#2E2C27] dark:text-[#F1F1EF] placeholder-[#9B9A97] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#37352F] text-white border-[#37352F] dark:bg-[#E6E6E4] dark:text-[#191919] dark:border-[#E6E6E4]'
                    : 'bg-white dark:bg-[#202020] text-[#5C5A54] dark:text-[#B4B4AE] border-[#E6E6E2] dark:border-[#303030] hover:bg-[#F5F5F3] dark:hover:bg-[#292929]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFDFDB] dark:border-[#343434] p-10 text-center text-sm text-[#8A8882]">
          Nenhum termo encontrado para “{search}”.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredTerms.map((term) => {
            const isHighlighted = highlightTermId === term.id;
            const relatedTopic = term.relatedTopicId
              ? getTopicById(term.relatedTopicId)
              : undefined;

            return (
              <div
                key={term.id}
                id={`term-${term.id}`}
                className={`rounded-xl border p-4 sm:p-5 transition-all scroll-mt-24 ${
                  isHighlighted
                    ? 'border-[#2383E2] dark:border-[#5BA4EE] bg-[#F4F9FC] dark:bg-[#1B252E] ring-2 ring-[#2383E2]/20'
                    : 'border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="text-[15.5px] font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
                    {term.term}
                  </h2>
                  <span className="text-[10.5px] px-2 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#2B2B2B] text-[#787774] dark:text-[#A1A19D] shrink-0">
                    {term.category}
                  </span>
                </div>

                <p className="text-[13.5px] leading-relaxed text-[#4A4842] dark:text-[#D2D2CE]">
                  {term.fullDefinition}
                </p>

                {term.example && (
                  <p className="mt-2.5 text-xs leading-relaxed px-3 py-2 rounded-lg bg-[#F7F7F5] dark:bg-[#262626] text-[#5C5A54] dark:text-[#B8B8B3]">
                    <strong className="font-semibold text-[#37352F] dark:text-[#E6E6E4]">
                      Exemplo:{' '}
                    </strong>
                    {term.example}
                  </p>
                )}

                {relatedTopic && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'lesson', topicId: relatedTopic.id })
                    }
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#1D6FB8] dark:text-[#73B7F0] hover:underline cursor-pointer"
                  >
                    <span>
                      Ver aula: {relatedTopic.shortTitle}
                      {relatedTopic.stage === 2 ? ' (Etapa 2)' : ''}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
