import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calculator,
  Search,
  X,
} from 'lucide-react';
import { ALL_TOPICS, getPhaseForTopic } from '../../data';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { AppView, SimulatorTab } from '../../types/curriculum';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
}

interface SearchItem {
  id: string;
  kind: 'lesson' | 'glossary' | 'simulator';
  title: string;
  subtitle: string;
  badge: string;
  searchable: string;
  action: AppView;
}

const SIMULATOR_ITEMS: SearchItem[] = [
  {
    id: 'sim-compound',
    kind: 'simulator',
    title: 'Calculadora de Juros Compostos',
    subtitle: 'Simule aportes mensais, taxa, prazo e gráfico de juros acumulados',
    badge: 'Simulador',
    searchable: 'simulador calculadora juros compostos aportes grafico inflacao',
    action: { type: 'simulators', tab: 'compound' as SimulatorTab },
  },
  {
    id: 'sim-rates',
    kind: 'simulator',
    title: 'Conversor de Taxas Equivalentes & Ganho Real',
    subtitle: 'Converta taxa anual ↔ mensal e calcule a Equação de Fisher',
    badge: 'Simulador',
    searchable: 'conversor taxas equivalentes mensal anual fisher nominal real inflacao',
    action: { type: 'simulators', tab: 'rates' as SimulatorTab },
  },
  {
    id: 'sim-cdb-lci',
    kind: 'simulator',
    title: 'Comparador CDB vs. LCI / LCA',
    subtitle: 'Compare rendimento líquido considerando tabela regressiva de IR e IOF',
    badge: 'Simulador',
    searchable: 'comparador cdb lci lca ir regressivo iof isento cdi equivalencia',
    action: { type: 'simulators', tab: 'cdb-lci' as SimulatorTab },
  },
  {
    id: 'sim-loss-asymmetry',
    kind: 'simulator',
    title: 'Simulador de Assimetria das Perdas',
    subtitle: 'Veja quanto precisa subir e quantos anos leva para recuperar uma queda',
    badge: 'Simulador',
    searchable: 'assimetria perdas queda prejuizo recuperacao graham margem seguranca',
    action: { type: 'simulators', tab: 'loss-asymmetry' as SimulatorTab },
  },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onNavigate,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<SearchItem[]>(() => {
    const lessonItems: SearchItem[] = ALL_TOPICS.map((topic) => {
      const phase = getPhaseForTopic(topic.id);
      return {
        id: `lesson-${topic.id}`,
        kind: 'lesson',
        title: topic.title,
        subtitle: topic.subtitle,
        badge:
          topic.stage === 2
            ? `Fase ${phase?.number} · Etapa 2`
            : `Fase ${phase?.number}`,
        searchable: normalize(
          `${topic.title} ${topic.shortTitle} ${topic.subtitle} ${topic.branchLabel} ${topic.keyTerms.join(' ')} ${phase?.title ?? ''}`
        ),
        action: { type: 'lesson', topicId: topic.id },
      };
    });

    const glossaryItems: SearchItem[] = GLOSSARY_TERMS.map((term) => ({
      id: `gloss-${term.id}`,
      kind: 'glossary',
      title: term.term,
      subtitle: term.shortDefinition,
      badge: `Glossário · ${term.category}`,
      searchable: normalize(
        `${term.term} ${(term.aliases ?? []).join(' ')} ${term.shortDefinition} ${term.category}`
      ),
      action: { type: 'glossary', highlightTermId: term.id },
    }));

    return [...lessonItems, ...SIMULATOR_ITEMS, ...glossaryItems];
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) {
      // Show Stage 1 lessons + simulators + top terms by default
      return [
        ...allItems.filter((i) => i.kind === 'lesson').slice(0, 8),
        ...SIMULATOR_ITEMS,
        ...allItems.filter((i) => i.kind === 'glossary').slice(0, 5),
      ];
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter((item) => tokens.every((tk) => item.searchable.includes(tk)))
      .slice(0, 18);
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        onNavigate(filtered[selectedIndex].action);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onNavigate, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida de aulas, termos e simuladores"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/35 dark:bg-black/60 backdrop-blur-[1.5px]"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-[600px] rounded-xl border border-[#E5E5E1] dark:border-[#343434] bg-white dark:bg-[#222222] shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EFEFED] dark:border-[#2F2F2F]">
          <Search className="w-4 h-4 text-[#8A8882] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar aulas, termos técnicos (CDI, FGC, IPCA...) ou simuladores..."
            className="flex-1 bg-transparent text-[14.5px] text-[#2E2C27] dark:text-[#F1F1EF] placeholder-[#9B9A97] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded hover:bg-[#F1F1EF] dark:hover:bg-[#2E2E2E] text-[#8A8882] cursor-pointer"
              aria-label="Limpar busca"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#303030] text-[#787774] dark:text-[#9A9A95]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#8A8882]">
              Nenhum resultado para “{query}”. Tente termos como <em>Selic</em>,{' '}
              <em>FGC</em>, <em>reserva</em> ou <em>juros</em>.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        onNavigate(item.action);
                        onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#EFEFED] dark:bg-[#2D2D2D]'
                          : 'hover:bg-[#F7F7F5] dark:hover:bg-[#282828]'
                      }`}
                    >
                      <span className="w-7 h-7 rounded-md bg-[#F3F3F1] dark:bg-[#323232] text-[#6B6963] dark:text-[#B4B4AE] flex items-center justify-center shrink-0">
                        {item.kind === 'lesson' && <BookOpen className="w-3.5 h-3.5" />}
                        {item.kind === 'glossary' && (
                          <BookMarked className="w-3.5 h-3.5" />
                        )}
                        {item.kind === 'simulator' && (
                          <Calculator className="w-3.5 h-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[13.5px] font-medium text-[#2E2C27] dark:text-[#EFEFED] truncate">
                            {item.title}
                          </span>
                          <span className="text-[10.5px] px-1.5 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#333333] text-[#787774] dark:text-[#A1A19D] shrink-0">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#787774] dark:text-[#9A9A95] truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 text-[#8A8882] transition-opacity ${
                          isSelected ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 border-t border-[#EFEFED] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#1D1D1D] flex items-center justify-between text-[11px] text-[#8A8882]">
          <div className="flex items-center gap-3">
            <span>↑↓ navegar</span>
            <span>↵ abrir</span>
            <span>esc fechar</span>
          </div>
          <span>{filtered.length} resultados</span>
        </div>
      </div>
    </div>
  );
}
