import { PhaseAccent, TopicStatus } from '../types/curriculum';

export interface PhaseAccentStyle {
  badgeBg: string;
  badgeText: string;
  softBg: string;
  border: string;
  dot: string;
  bar: string;
  ring: string;
  line: string;
}

export const PHASE_ACCENT_STYLES: Record<PhaseAccent, PhaseAccentStyle> = {
  blue: {
    badgeBg: 'bg-[#E7F3F8] dark:bg-[#1C2C38]',
    badgeText: 'text-[#1D6FB8] dark:text-[#73B7F0]',
    softBg: 'bg-[#F4F9FC] dark:bg-[#1A242D]',
    border: 'border-[#CEE3F0] dark:border-[#2A3F52]',
    dot: 'bg-[#2383E2] dark:bg-[#5BA4EE]',
    bar: 'bg-[#2383E2] dark:bg-[#529CE8]',
    ring: 'ring-[#2383E2]/25',
    line: 'border-[#C5DDF0] dark:border-[#2B4256]',
  },
  emerald: {
    badgeBg: 'bg-[#EDF3EC] dark:bg-[#1C2C22]',
    badgeText: 'text-[#2B7344] dark:text-[#6EC58B]',
    softBg: 'bg-[#F5FAF4] dark:bg-[#19251D]',
    border: 'border-[#D2E4D0] dark:border-[#2B4333]',
    dot: 'bg-[#358852] dark:bg-[#58B97B]',
    bar: 'bg-[#358852] dark:bg-[#52B275]',
    ring: 'ring-[#358852]/25',
    line: 'border-[#C8DFC6] dark:border-[#2C4735]',
  },
  amber: {
    badgeBg: 'bg-[#FBF3DB] dark:bg-[#31291A]',
    badgeText: 'text-[#9F6314] dark:text-[#E5B667]',
    softBg: 'bg-[#FDF9EE] dark:bg-[#262118]',
    border: 'border-[#EFE0B5] dark:border-[#493C25]',
    dot: 'bg-[#C7831B] dark:bg-[#DFA94F]',
    bar: 'bg-[#C7831B] dark:bg-[#D9A249]',
    ring: 'ring-[#C7831B]/25',
    line: 'border-[#E9D7A5] dark:border-[#4C3F26]',
  },
  violet: {
    badgeBg: 'bg-[#F4F0F8] dark:bg-[#2A2235]',
    badgeText: 'text-[#6940A5] dark:text-[#B998EA]',
    softBg: 'bg-[#F9F6FC] dark:bg-[#221D2B]',
    border: 'border-[#E2D6F0] dark:border-[#403352]',
    dot: 'bg-[#7A4DB8] dark:bg-[#A682DE]',
    bar: 'bg-[#7A4DB8] dark:bg-[#A07CD8]',
    ring: 'ring-[#7A4DB8]/25',
    line: 'border-[#DACBE9] dark:border-[#433557]',
  },
  rose: {
    badgeBg: 'bg-[#FDEBEC] dark:bg-[#342022]',
    badgeText: 'text-[#B8403A] dark:text-[#EE8D88]',
    softBg: 'bg-[#FEF6F6] dark:bg-[#291B1C]',
    border: 'border-[#F3D1D3] dark:border-[#4E2F31]',
    dot: 'bg-[#C84B45] dark:bg-[#E17873]',
    bar: 'bg-[#C84B45] dark:bg-[#DC726D]',
    ring: 'ring-[#C84B45]/25',
    line: 'border-[#ECC6C8] dark:border-[#523234]',
  },
};

export const STATUS_META: Record<
  TopicStatus,
  {
    label: string;
    shortLabel: string;
    pillClass: string;
    dotClass: string;
  }
> = {
  not_started: {
    label: 'Não iniciado',
    shortLabel: 'Não iniciado',
    pillClass:
      'bg-[#F1F1EF] text-[#6B6963] border-[#E4E4E0] dark:bg-[#2A2A2A] dark:text-[#A1A19D] dark:border-[#373737]',
    dotClass: 'bg-[#B5B4B0] dark:bg-[#666662]',
  },
  studying: {
    label: 'Estudando',
    shortLabel: 'Estudando',
    pillClass:
      'bg-[#FBF3DB] text-[#9A6012] border-[#EFE0B5] dark:bg-[#332A19] dark:text-[#E5B869] dark:border-[#4B3D24]',
    dotClass: 'bg-[#D28A1C] dark:bg-[#E5B45B]',
  },
  completed: {
    label: 'Concluído',
    shortLabel: 'Concluído',
    pillClass:
      'bg-[#EDF3EC] text-[#286F40] border-[#CEE2CC] dark:bg-[#1C2D22] dark:text-[#6BC589] dark:border-[#2C4635]',
    dotClass: 'bg-[#2F854D] dark:bg-[#58B97B]',
  },
};
