import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface NotionToggleProps {
  title: string;
  defaultOpen?: boolean;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}

export function NotionToggle({
  title,
  defaultOpen = false,
  badge,
  children,
  className = '',
}: NotionToggleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-lg border border-[#EAEAE6] dark:border-[#2F2F2F] bg-white dark:bg-[#1E1E1E] overflow-hidden ${className}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center gap-2.5 px-4 py-3 text-left hover:bg-[#F7F7F5] dark:hover:bg-[#262626] transition-colors cursor-pointer"
      >
        <ChevronRight
          className={`w-4 h-4 shrink-0 text-[#787774] dark:text-[#9A9A95] transition-transform duration-150 ${
            isOpen ? 'rotate-90' : ''
          }`}
        />
        <span className="text-[14.5px] font-medium text-[#37352F] dark:text-[#E6E6E4] flex-1">
          {title}
        </span>
        {badge && (
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#2B2B2B] text-[#787774] dark:text-[#A1A19D] shrink-0">
            {badge}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-1 pl-10 border-t border-[#F0F0EC] dark:border-[#2A2A2A] text-[14.5px] leading-[1.7] text-[#4A4842] dark:text-[#CFCFCB] space-y-2.5">
          {children}
        </div>
      )}
    </div>
  );
}
