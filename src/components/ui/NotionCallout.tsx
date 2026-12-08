import React from 'react';
import {
  AlertTriangle,
  Calculator,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { CalloutVariant } from '../../types/curriculum';

interface NotionCalloutProps {
  variant: CalloutVariant;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

const VARIANT_CONFIG: Record<
  CalloutVariant,
  {
    bg: string;
    border: string;
    iconColor: string;
    titleColor: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  analogy: {
    bg: 'bg-[#F3F8FB] dark:bg-[#1B252E]',
    border: 'border-[#DCEAF3] dark:border-[#2A3C4C]',
    iconColor: 'text-[#2383E2] dark:text-[#6EB2F2]',
    titleColor: 'text-[#1D548A] dark:text-[#98C8F6]',
    Icon: Lightbulb,
  },
  formula: {
    bg: 'bg-[#F7F7F5] dark:bg-[#232322]',
    border: 'border-[#E6E6E2] dark:border-[#333330]',
    iconColor: 'text-[#5C5A54] dark:text-[#B4B4AE]',
    titleColor: 'text-[#37352F] dark:text-[#E6E6E4]',
    Icon: Calculator,
  },
  warning: {
    bg: 'bg-[#FDF6E7] dark:bg-[#2C2418]',
    border: 'border-[#F1E0BC] dark:border-[#493A22]',
    iconColor: 'text-[#C27816] dark:text-[#E6B562]',
    titleColor: 'text-[#8B530E] dark:text-[#F0CB85]',
    Icon: AlertTriangle,
  },
  tip: {
    bg: 'bg-[#F3F8F2] dark:bg-[#1B271F]',
    border: 'border-[#D7E8D5] dark:border-[#2C4233]',
    iconColor: 'text-[#2E7D4A] dark:text-[#6BC589]',
    titleColor: 'text-[#235F38] dark:text-[#92D7A8]',
    Icon: Sparkles,
  },
  info: {
    bg: 'bg-[#F7F7F5] dark:bg-[#222222]',
    border: 'border-[#E8E8E4] dark:border-[#323232]',
    iconColor: 'text-[#6B6963] dark:text-[#A8A8A3]',
    titleColor: 'text-[#37352F] dark:text-[#E6E6E4]',
    Icon: Info,
  },
};

export function NotionCallout({
  variant,
  title,
  subtitle,
  children,
  className = '',
}: NotionCalloutProps) {
  const { bg, border, iconColor, titleColor, Icon } = VARIANT_CONFIG[variant];

  return (
    <div
      className={`rounded-lg border ${bg} ${border} p-4 sm:p-5 flex items-start gap-3.5 ${className}`}
    >
      <div className={`mt-0.5 shrink-0 ${iconColor}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        {title && (
          <div>
            <h4 className={`text-[15px] font-semibold leading-snug ${titleColor}`}>
              {title}
            </h4>
            {subtitle && (
              <p className="text-xs text-[#787774] dark:text-[#9A9A95] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        )}
        <div className="text-[14.5px] leading-[1.7] text-[#37352F] dark:text-[#DCDCD8] space-y-2.5">
          {children}
        </div>
      </div>
    </div>
  );
}
