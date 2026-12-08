import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { GLOSSARY_MAP } from '../../data/glossary';

interface GlossaryTooltipProps {
  termId: string;
  displayLabel?: string;
  onOpenGlossary?: (termId: string) => void;
}

export function GlossaryTooltip({
  termId,
  displayLabel,
  onOpenGlossary,
}: GlossaryTooltipProps) {
  const term = GLOSSARY_MAP[termId];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open && !pinned) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open, pinned]);

  if (!term) {
    return <span>{displayLabel ?? termId}</span>;
  }

  const label = displayLabel ?? term.term;
  const isVisible = open || pinned;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setPinned((prev) => !prev)}
        className="inline font-medium text-[#2383E2] dark:text-[#6EB2F2] underline decoration-dotted decoration-[#2383E2]/55 dark:decoration-[#6EB2F2]/55 underline-offset-[3px] hover:decoration-solid focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2383E2]/40 rounded-xs cursor-help transition-colors"
        aria-expanded={isVisible}
        aria-label={`Definição de ${term.term}`}
      >
        {label}
      </button>

      {isVisible && (
        <span
          role="tooltip"
          className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 z-50 w-72 sm:w-80 max-w-[85vw] rounded-lg border border-[#E5E5E1] dark:border-[#343434] bg-white dark:bg-[#252525] p-3.5 text-left shadow-lg shadow-black/8 dark:shadow-black/40 block"
        >
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#37352F] dark:text-[#E6E6E4]">
              <BookOpen className="w-3.5 h-3.5 text-[#2383E2] dark:text-[#6EB2F2] shrink-0" />
              {term.term}
            </span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#F3F3F1] dark:bg-[#303030] text-[#787774] dark:text-[#A1A19D]">
              {term.category}
            </span>
          </span>
          <span className="block text-xs leading-relaxed text-[#57554F] dark:text-[#C5C5C1] font-normal">
            {term.shortDefinition}
          </span>
          {onOpenGlossary && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPinned(false);
                setOpen(false);
                onOpenGlossary(term.id);
              }}
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#2383E2] dark:text-[#6EB2F2] hover:underline"
            >
              Ver no glossário completo
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </span>
      )}
    </span>
  );
}

interface RichTextProps {
  text: string;
  onOpenGlossary?: (termId: string) => void;
}

/**
 * Renders lightweight editorial inline markup:
 * - {{term-id}} or {{term-id|Custom Label}} -> interactive GlossaryTooltip
 * - **bold** -> strong
 * - *italic* -> em
 * - `code` -> subtle Notion monospace chip
 */
export function RichText({ text, onOpenGlossary }: RichTextProps) {
  const tokenRegex = /(\{\{[^}]+\}\}|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('{{') && part.endsWith('}}')) {
          const inner = part.slice(2, -2);
          const [termId, customLabel] = inner.split('|');
          return (
            <GlossaryTooltip
              key={idx}
              termId={termId.trim()}
              displayLabel={customLabel?.trim()}
              onOpenGlossary={onOpenGlossary}
            />
          );
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <em key={idx} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }

        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.87em] px-1.5 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#2B2B2B] text-[#B8403A] dark:text-[#EE8D88] tabular-nums"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
