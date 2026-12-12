import { useMemo, useState } from 'react';
import { AlertTriangle, Clock, ShieldAlert, TrendingDown, TrendingUp } from 'lucide-react';
import { calculateLossAsymmetry } from '../../utils/financialMath';
import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';

interface LossAsymmetryCardProps {
  compact?: boolean;
}

const PRESET_DROPS = [10, 20, 30, 50, 75, 80, 90, 95];

const REFERENCE_TIERS = [
  { drop: 20, gain: '+25%' },
  { drop: 50, gain: '+100%' },
  { drop: 75, gain: '+300%' },
  { drop: 80, gain: '+400%' },
  { drop: 90, gain: '+900%' },
  { drop: 95, gain: '+1.900%' },
];

export function LossAsymmetryCard({ compact = false }: LossAsymmetryCardProps) {
  const [lossPct, setLossPct] = useState(50);
  const [initialCapital, setInitialCapital] = useState(10000);
  const [recoveryRate, setRecoveryRate] = useState(10);

  const result = useMemo(
    () =>
      calculateLossAsymmetry({
        initialCapital,
        lossPct,
        recoveryAnnualRatePct: recoveryRate,
      }),
    [initialCapital, lossPct, recoveryRate]
  );

  const severityLabel =
    lossPct >= 75
      ? 'Dano severo — recuperação quase impraticável'
      : lossPct >= 40
        ? 'Zona crítica — exige multiplicar o capital restante'
        : lossPct >= 20
          ? 'Oscilação relevante — já consome anos de juros'
          : 'Queda administrável dentro de uma carteira diversificada';

  // Proportional bar capped visually while preserving clear contrast
  const gainBarWidth = Math.min(100, Math.max(12, (result.requiredGainPct / 200) * 100));

  return (
    <section
      aria-label="Simulador de Assimetria das Perdas"
      className="rounded-xl border border-[#E5E5E1] dark:border-[#303030] bg-white dark:bg-[#1E1E1E] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#F7F7F5] dark:bg-[#242424] border-b border-[#EAEAE6] dark:border-[#2F2F2F] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-[#FDEBEC] dark:bg-[#342022] border border-[#F3D1D3] dark:border-[#4E2F31] flex items-center justify-center text-[#B8403A] dark:text-[#EE8D88]">
            <TrendingDown className="w-4 h-4" />
          </span>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#787774] dark:text-[#9A9A95]">
              Simulador Visual · O Investidor Inteligente (Cap. 20)
            </span>
            <h3 className="text-[15.5px] font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              A Matemática Assimétrica das Perdas
            </h3>
          </div>
        </div>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#2E2E2E] text-[#6B6963] dark:text-[#A8A8A3]">
          Interativo
        </span>
      </div>

      <div className={`p-5 ${compact ? 'sm:p-5' : 'sm:p-6'} space-y-5`}>
        <p className="text-[13.5px] leading-relaxed text-[#57554F] dark:text-[#C5C5C1]">
          Escolha uma queda percentual abaixo e veja na hora quanto o patrimônio restante
          precisa subir — e quantos anos de rendimento leva —{' '}
          <strong className="font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
            apenas para voltar ao zero a zero
          </strong>
          .
        </p>

        {/* Preset Drop Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-[#8A8882] dark:text-[#8E8E89] mr-1">
            Queda rápida:
          </span>
          {PRESET_DROPS.map((drop) => {
            const active = lossPct === drop;
            return (
              <button
                key={drop}
                type="button"
                onClick={() => setLossPct(drop)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium border transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#B8403A] dark:bg-[#D96B66] text-white border-[#B8403A] dark:border-[#D96B66]'
                    : 'bg-white dark:bg-[#242424] text-[#57554F] dark:text-[#C5C5C1] border-[#E5E5E1] dark:border-[#343434] hover:bg-[#F5F5F3] dark:hover:bg-[#2C2C2C]'
                }`}
              >
                −{drop}%
              </button>
            );
          })}
        </div>

        {/* Interactive Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Loss Slider */}
          <div className="sm:col-span-1 rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="loss-slider"
                className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]"
              >
                Queda no capital
              </label>
              <span className="font-mono text-sm font-bold text-[#B8403A] dark:text-[#EE8D88] tabular-nums">
                −{lossPct}%
              </span>
            </div>
            <input
              id="loss-slider"
              type="range"
              min={5}
              max={95}
              step={1}
              value={lossPct}
              onChange={(e) => setLossPct(Number(e.target.value))}
              className="w-full accent-[#B8403A] dark:accent-[#EE8D88] cursor-pointer h-1.5 mt-1"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#9B9A97] mt-1">
              <span>−5%</span>
              <span>−50%</span>
              <span>−95%</span>
            </div>
          </div>

          {/* Initial Capital */}
          <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
            <label
              htmlFor="loss-capital"
              className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5"
            >
              Capital inicial (R$)
            </label>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-[#8A8882]">R$</span>
              <input
                id="loss-capital"
                type="number"
                min={100}
                step={1000}
                value={Number.isNaN(initialCapital) ? '' : initialCapital}
                onChange={(e) =>
                  setInitialCapital(Math.max(100, Number(e.target.value)))
                }
                className="w-full bg-transparent text-base font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
              />
            </div>
            <p className="mt-1 text-[11px] text-[#8A8882] dark:text-[#8E8E89]">
              Referência para visualizar em Reais
            </p>
          </div>

          {/* Recovery Rate */}
          <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
            <label
              htmlFor="loss-recovery-rate"
              className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5"
            >
              Taxa anual de recuperação
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="loss-recovery-rate"
                type="number"
                min={1}
                max={40}
                step={0.5}
                value={Number.isNaN(recoveryRate) ? '' : recoveryRate}
                onChange={(e) =>
                  setRecoveryRate(Math.min(40, Math.max(1, Number(e.target.value))))
                }
                className="w-full bg-transparent text-base font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
              />
              <span className="text-xs font-mono text-[#8A8882]">% a.a.</span>
            </div>
            <p className="mt-1 text-[11px] text-[#8A8882] dark:text-[#8E8E89]">
              Rendimento médio após o tombo
            </p>
          </div>
        </div>

        {/* 3 Result KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-4">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#6B6963] dark:text-[#A1A19D]">
              <ShieldAlert className="w-3.5 h-3.5 text-[#8A8882]" />
              Saldo após a queda
            </span>
            <p className="mt-1 text-lg sm:text-xl font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF]">
              {formatCurrency(result.remainingCapital)}
            </p>
            <p className="mt-1 text-[11px] text-[#B8403A] dark:text-[#EE8D88] font-mono tabular-nums">
              −{formatCurrency(result.lostAmount)} evaporados
            </p>
          </div>

          <div className="rounded-xl border border-[#F3D1D3] dark:border-[#4E2F31] bg-[#FEF6F6] dark:bg-[#291B1C] p-4">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#9E3530] dark:text-[#F09A95]">
              <TrendingUp className="w-3.5 h-3.5" />
              Alta necessária p/ empatar
            </span>
            <p className="mt-1 text-lg sm:text-xl font-bold font-mono tabular-nums text-[#B8403A] dark:text-[#F39691]">
              +{formatPercent(result.requiredGainPct, result.requiredGainPct >= 100 ? 0 : 1)}
            </p>
            <p className="mt-1 text-[11px] text-[#8A4E4B] dark:text-[#CFA29F] font-mono tabular-nums">
              Multiplicar saldo por {formatNumber(100 / (100 - lossPct), 2)}×
            </p>
          </div>

          <div className="rounded-xl border border-[#EFE0B5] dark:border-[#493C25] bg-[#FDF9EE] dark:bg-[#262118] p-4">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#9A6012] dark:text-[#E5B869]">
              <Clock className="w-3.5 h-3.5" />
              Tempo só para voltar ao zero
            </span>
            <p className="mt-1 text-lg sm:text-xl font-bold font-mono tabular-nums text-[#8A500D] dark:text-[#F0CB85]">
              {formatNumber(result.yearsToRecover, 1)} anos
            </p>
            <p className="mt-1 text-[11px] text-[#8C6429] dark:text-[#C9A86A]">
              Rendendo {formatPercent(recoveryRate, 1)} ao ano sem novos aportes
            </p>
          </div>
        </div>

        {/* Visual Asymmetry Comparison Bars */}
        <div className="rounded-xl border border-[#EFEFED] dark:border-[#2C2C2C] bg-[#FAFAFA] dark:bg-[#222222] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#37352F] dark:text-[#E6E6E4]">
              Comparação visual da assimetria
            </span>
            <span className="text-[11px] text-[#787774] dark:text-[#9A9A95]">
              {severityLabel}
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#6B6963] dark:text-[#A8A8A3]">Queda sofrida</span>
                <span className="font-mono font-semibold text-[#57554F] dark:text-[#D2D2CE] tabular-nums">
                  −{lossPct}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EAEAE6] dark:bg-[#313131] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#8A8882] dark:bg-[#7A7A76] transition-all duration-300"
                  style={{ width: `${Math.max(4, lossPct * 0.5)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#9E3530] dark:text-[#F09A95] font-medium">
                  Subida exigida apenas para voltar ao capital inicial
                </span>
                <span className="font-mono font-bold text-[#B8403A] dark:text-[#F39691] tabular-nums">
                  +{formatPercent(result.requiredGainPct, 1)}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F5E4E5] dark:bg-[#362224] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C84B45] dark:bg-[#E17873] transition-all duration-300"
                  style={{ width: `${gainBarWidth}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Reference Strip */}
          <div className="pt-2 border-t border-[#EAEAE6] dark:border-[#2F2F2F] grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {REFERENCE_TIERS.map((tier) => {
              const isSelected = lossPct === tier.drop;
              return (
                <button
                  key={tier.drop}
                  type="button"
                  onClick={() => setLossPct(tier.drop)}
                  className={`px-2 py-1.5 rounded-lg border text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#C84B45] dark:border-[#E17873] bg-[#FEF6F6] dark:bg-[#331F21]'
                      : 'border-[#EAEAE6] dark:border-[#303030] bg-white dark:bg-[#1E1E1E] hover:bg-[#F5F5F3] dark:hover:bg-[#282828]'
                  }`}
                >
                  <span className="block font-mono text-[11px] text-[#787774] dark:text-[#9A9A95]">
                    −{tier.drop}%
                  </span>
                  <span className="block font-mono text-[11.5px] font-bold text-[#B8403A] dark:text-[#EE8D88] tabular-nums">
                    {tier.gain}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Takeaway Strip */}
        <div className="flex items-start gap-2.5 rounded-lg bg-[#F7F7F5] dark:bg-[#242424] border border-[#EAEAE6] dark:border-[#303030] px-3.5 py-3 text-xs leading-relaxed text-[#57554F] dark:text-[#C5C5C1]">
          <AlertTriangle className="w-4 h-4 text-[#C7831B] dark:text-[#DFA94F] shrink-0 mt-0.5" />
          <p>
            <strong className="font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
              Lição de Benjamin Graham:
            </strong>{' '}
            enquanto você luta {formatNumber(result.yearsToRecover, 1)} anos apenas para
            recuperar uma queda de {lossPct}%, um investidor disciplinado que protegeu o
            principal já estaria multiplicando patrimônio com juros compostos desde o Dia 1.
          </p>
        </div>
      </div>
    </section>
  );
}
