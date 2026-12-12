import {
  ArrowLeft,
  ArrowLeftRight,
  Calculator,
  Scale,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { AppView, SimulatorPreset, SimulatorTab } from '../../types/curriculum';
import { CdbVsLciSimulator } from './CdbVsLciSimulator';
import { CompoundSimulator } from './CompoundSimulator';
import { LossAsymmetryCard } from './LossAsymmetryCard';
import { RateConverterSimulator } from './RateConverterSimulator';

interface SimulatorsViewProps {
  activeTab: SimulatorTab;
  preset?: SimulatorPreset;
  isDark: boolean;
  onSelectTab: (tab: SimulatorTab) => void;
  onNavigate: (view: AppView) => void;
}

const TABS: {
  id: SimulatorTab;
  label: string;
  shortLabel: string;
  description: string;
  Icon: typeof TrendingUp;
}[] = [
  {
    id: 'compound',
    label: 'Juros Compostos',
    shortLabel: 'Juros Compostos',
    description: 'Patrimônio investido vs. juros acumulados ao longo do tempo',
    Icon: TrendingUp,
  },
  {
    id: 'rates',
    label: 'Taxas Equivalentes & Ganho Real',
    shortLabel: 'Taxas & Inflação',
    description: 'Conversor anual ↔ mensal e Equação de Fisher',
    Icon: ArrowLeftRight,
  },
  {
    id: 'cdb-lci',
    label: 'CDB vs. LCI / LCA',
    shortLabel: 'CDB vs. LCI/LCA',
    description: 'Comparação líquida com tabela regressiva de IR e IOF',
    Icon: Scale,
  },
  {
    id: 'loss-asymmetry',
    label: 'Assimetria das Perdas',
    shortLabel: 'Assimetria',
    description: 'Quanto é preciso subir (e quantos anos leva) para recuperar uma queda',
    Icon: TrendingDown,
  },
];

export function SimulatorsView({
  activeTab,
  preset,
  isDark,
  onSelectTab,
  onNavigate,
}: SimulatorsViewProps) {
  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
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
          <Calculator className="w-3.5 h-3.5 text-[#2383E2] dark:text-[#6EB2F2]" />
          <span>Ferramentas Interativas em Reais (R$)</span>
        </div>
        <h1 className="text-2xl sm:text-[34px] font-bold tracking-tight text-[#2E2C27] dark:text-[#F1F1EF]">
          Simuladores Financeiros
        </h1>
        <p className="mt-2 text-[15px] text-[#6B6963] dark:text-[#A8A8A3] max-w-[680px]">
          Teste na prática os conceitos das aulas: projete juros compostos, converta taxas
          sem errar e descubra quando uma LCI/LCA isenta vence um CDB tributado.
        </p>
      </header>

      {/* Notion Database-style Tabs */}
      <div className="mb-7 border-b border-[#EAEAE6] dark:border-[#2C2C2C] flex items-center gap-1 overflow-x-auto">
        {TABS.map(({ id, label, shortLabel, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-[13.5px] font-medium border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'border-[#37352F] dark:border-[#E6E6E4] text-[#2E2C27] dark:text-white'
                  : 'border-transparent text-[#787774] dark:text-[#9A9A95] hover:text-[#37352F] dark:hover:text-[#DCDCD8]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tool */}
      {activeTab === 'compound' && <CompoundSimulator preset={preset} isDark={isDark} />}
      {activeTab === 'rates' && <RateConverterSimulator preset={preset} />}
      {activeTab === 'cdb-lci' && <CdbVsLciSimulator preset={preset} isDark={isDark} />}
      {activeTab === 'loss-asymmetry' && <LossAsymmetryCard />}
    </div>
  );
}
