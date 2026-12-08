import { useEffect, useState } from 'react';
import { ArrowLeftRight, AlertTriangle } from 'lucide-react';
import { SimulatorPreset } from '../../types/curriculum';
import {
  annualToMonthlyRate,
  calculateRealReturn,
  monthlyToAnnualRate,
} from '../../utils/financialMath';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { NotionCallout } from '../ui/NotionCallout';

interface RateConverterSimulatorProps {
  preset?: SimulatorPreset;
}

export function RateConverterSimulator({ preset }: RateConverterSimulatorProps) {
  const [direction, setDirection] = useState<'annual-to-monthly' | 'monthly-to-annual'>(
    'annual-to-monthly'
  );
  const [rateInput, setRateInput] = useState(12);

  // Fisher (Nominal vs Real)
  const [nominalRate, setNominalRate] = useState(preset?.nominalRate ?? 10.5);
  const [inflationRate, setInflationRate] = useState(preset?.inflationRate ?? 4.5);

  useEffect(() => {
    if (!preset) return;
    if (preset.nominalRate !== undefined) setNominalRate(preset.nominalRate);
    if (preset.inflationRate !== undefined) setInflationRate(preset.inflationRate);
  }, [preset]);

  const equivalentRate =
    direction === 'annual-to-monthly'
      ? annualToMonthlyRate(rateInput)
      : monthlyToAnnualRate(rateInput);

  const naiveRate =
    direction === 'annual-to-monthly' ? rateInput / 12 : rateInput * 12;

  // Impact in R$ over 5 years on R$ 50.000 comparing exact vs naive
  const baseCapital = 50000;
  const exact5y =
    direction === 'annual-to-monthly'
      ? baseCapital * Math.pow(1 + rateInput / 100, 5)
      : baseCapital * Math.pow(1 + rateInput / 100, 60);
  const naive5y =
    direction === 'annual-to-monthly'
      ? baseCapital * Math.pow(1 + naiveRate / 100, 60)
      : baseCapital * Math.pow(1 + naiveRate / 100, 5);
  const impactDiffReais = Math.abs(exact5y - naive5y);

  // Fisher calculations
  const exactRealReturn = calculateRealReturn(nominalRate, inflationRate);
  const naiveRealReturn = nominalRate - inflationRate;
  const capital100kNominal1y = 100000 * (1 + nominalRate / 100);
  const capital100kReal1y = capital100kNominal1y / (1 + inflationRate / 100);

  return (
    <div className="space-y-8">
      {/* SECTION 1: EQUIVALENT RATES */}
      <section className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              1. Conversor de Taxas Equivalentes (Anual ↔ Mensal)
            </h3>
            <p className="text-xs text-[#787774] dark:text-[#9A9A95] mt-0.5">
              Conversão exata sob juros compostos — sem cair na armadilha de dividir ou multiplicar por 12.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const nextDir =
                direction === 'annual-to-monthly'
                  ? 'monthly-to-annual'
                  : 'annual-to-monthly';
              setDirection(nextDir);
              setRateInput(nextDir === 'annual-to-monthly' ? 12 : 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] bg-[#FAFAFA] dark:bg-[#262626] hover:bg-[#F1F1EF] dark:hover:bg-[#2E2E2E] text-[#37352F] dark:text-[#E6E6E4] cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#2383E2] dark:text-[#6EB2F2]" />
            {direction === 'annual-to-monthly'
              ? 'Anual → Mensal'
              : 'Mensal → Anual'}
          </button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {(direction === 'annual-to-monthly'
            ? [
                { label: 'Selic 11,25% a.a.', val: 11.25 },
                { label: '12% a.a.', val: 12 },
                { label: '15% a.a.', val: 15 },
                { label: '24% a.a.', val: 24 },
              ]
            : [
                { label: '0,5% a.m.', val: 0.5 },
                { label: '1,0% a.m.', val: 1 },
                { label: '1,5% a.m.', val: 1.5 },
                { label: '2,5% a.m. (empréstimo)', val: 2.5 },
              ]
          ).map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setRateInput(item.val)}
              className="px-2.5 py-1 rounded-md text-xs border border-[#EAEAE6] dark:border-[#333333] bg-[#FAFAFA] dark:bg-[#242424] text-[#57554F] dark:text-[#C5C5C1] hover:bg-[#EFEFED] dark:hover:bg-[#2D2D2D] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Input & Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div className="rounded-xl border border-[#E5E5E1] dark:border-[#323232] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-4 flex flex-col justify-between">
            <label className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]">
              {direction === 'annual-to-monthly'
                ? 'Taxa anual conhecida (% a.a.)'
                : 'Taxa mensal conhecida (% a.m.)'}
            </label>
            <div className="mt-2 flex items-baseline gap-1.5">
              <input
                type="number"
                min={0}
                max={direction === 'annual-to-monthly' ? 500 : 40}
                step={0.05}
                value={Number.isNaN(rateInput) ? '' : rateInput}
                onChange={(e) => setRateInput(Math.max(0, Number(e.target.value)))}
                className="w-full bg-transparent text-2xl font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
              />
              <span className="text-sm font-mono text-[#787774]">
                {direction === 'annual-to-monthly' ? '% a.a.' : '% a.m.'}
              </span>
            </div>
            <p className="mt-2 text-[11px] font-mono text-[#8A8882]">
              {direction === 'annual-to-monthly'
                ? 'Fórmula: (1 + i_a)^(1/12) − 1'
                : 'Fórmula: (1 + i_m)^12 − 1'}
            </p>
          </div>

          {/* Exact Equivalent */}
          <div className="rounded-xl border border-[#CEE3F0] dark:border-[#2A3F52] bg-[#F4F9FC] dark:bg-[#1B252E] p-4 flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#1D6FB8] dark:text-[#73B7F0]">
              Taxa Equivalente Exata
            </span>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#1D548A] dark:text-[#98C8F6]">
              {formatPercent(equivalentRate, direction === 'annual-to-monthly' ? 4 : 2)}{' '}
              <span className="text-sm font-normal">
                {direction === 'annual-to-monthly' ? 'a.m.' : 'a.a.'}
              </span>
            </p>
            <p className="mt-2 text-[11.5px] text-[#556B7E] dark:text-[#A4BBCF]">
              Produz exatamente o mesmo resultado em juros compostos.
            </p>
          </div>

          {/* Naive Mistake Comparison */}
          <div className="rounded-xl border border-[#F1E0BC] dark:border-[#493A22] bg-[#FDF6E7] dark:bg-[#2C2418] p-4 flex flex-col justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6012] dark:text-[#E5B869]">
              <AlertTriangle className="w-3.5 h-3.5" />
              Erro comum ({direction === 'annual-to-monthly' ? '÷ 12' : '× 12'})
            </span>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#8B530E] dark:text-[#F0CB85]">
              {formatPercent(naiveRate, direction === 'annual-to-monthly' ? 4 : 2)}{' '}
              <span className="text-sm font-normal">
                {direction === 'annual-to-monthly' ? 'a.m.' : 'a.a.'}
              </span>
            </p>
            <p className="mt-2 text-[11.5px] text-[#7D5A2A] dark:text-[#D5BE95]">
              Em R$ 50 mil por 5 anos, esse erro distorce a conta em{' '}
              <strong className="font-mono">{formatCurrency(impactDiffReais)}</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: NOMINAL VS REAL (FISHER) */}
      <section className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-base font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
            2. Rentabilidade Nominal vs. Real (Equação de Fisher)
          </h3>
          <p className="text-xs text-[#787774] dark:text-[#9A9A95] mt-0.5">
            Descubra quanto seu poder de compra realmente cresceu depois de descontar a inflação (IPCA).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E5E5E1] dark:border-[#323232] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-4">
            <label className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5">
              Rentabilidade Nominal Líquida (% a.a.)
            </label>
            <div className="flex items-baseline gap-1.5">
              <input
                type="number"
                step={0.1}
                value={Number.isNaN(nominalRate) ? '' : nominalRate}
                onChange={(e) => setNominalRate(Number(e.target.value))}
                className="w-full bg-transparent text-xl font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
              />
              <span className="text-xs font-mono text-[#787774]">% a.a.</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E5E1] dark:border-[#323232] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-4">
            <label className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5">
              Inflação do Período — IPCA (% a.a.)
            </label>
            <div className="flex items-baseline gap-1.5">
              <input
                type="number"
                min={0}
                step={0.1}
                value={Number.isNaN(inflationRate) ? '' : inflationRate}
                onChange={(e) => setInflationRate(Math.max(0, Number(e.target.value)))}
                className="w-full bg-transparent text-xl font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
              />
              <span className="text-xs font-mono text-[#787774]">% a.a.</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div
            className={`rounded-xl border p-4 ${
              exactRealReturn >= 0
                ? 'border-[#D2E4D0] dark:border-[#2B4333] bg-[#F5FAF4] dark:bg-[#19251D]'
                : 'border-[#F3D1D3] dark:border-[#4E2F31] bg-[#FEF6F6] dark:bg-[#291B1C]'
            }`}
          >
            <p className="text-xs font-medium text-[#57554F] dark:text-[#B8B8B3]">
              Rentabilidade Real Exata (Fisher)
            </p>
            <p
              className={`mt-1 text-2xl font-bold font-mono tabular-nums ${
                exactRealReturn >= 0
                  ? 'text-[#225C36] dark:text-[#73CE92]'
                  : 'text-[#B8403A] dark:text-[#EE8D88]'
              }`}
            >
              {exactRealReturn >= 0 ? '+' : ''}
              {formatPercent(exactRealReturn, 2)}
            </p>
            <p className="mt-1 text-[11px] font-mono text-[#787774]">
              ((1 + {formatPercent(nominalRate, 1)}) ÷ (1 + {formatPercent(inflationRate, 1)})) − 1
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE6] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#1E1E1E] p-4">
            <p className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]">
              Subtração simples (aproximação)
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#37352F] dark:text-[#DCDCD8]">
              {naiveRealReturn >= 0 ? '+' : ''}
              {formatPercent(naiveRealReturn, 2)}
            </p>
            <p className="mt-1 text-[11px] text-[#787774] dark:text-[#9A9A95]">
              Superestima o ganho real em{' '}
              <span className="font-mono">
                {formatPercent(Math.abs(naiveRealReturn - exactRealReturn), 2)}
              </span>
              .
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE6] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#1E1E1E] p-4">
            <p className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]">
              Na prática em R$ 100.000 (1 ano)
            </p>
            <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF]">
              {formatCurrency(capital100kReal1y)}
            </p>
            <p className="mt-1 text-[11px] text-[#787774] dark:text-[#9A9A95]">
              Saldo no extrato: {formatCurrency(capital100kNominal1y)} (ganho real:{' '}
              {formatCurrency(capital100kReal1y - 100000)}).
            </p>
          </div>
        </div>

        {exactRealReturn < 0 && (
          <NotionCallout variant="warning" title="Atenção: Rentabilidade real negativa!">
            <p>
              Com retorno líquido nominal de <strong>{formatPercent(nominalRate, 2)}</strong>{' '}
              abaixo da inflação de <strong>{formatPercent(inflationRate, 2)}</strong>, você
              está <strong>perdendo poder de compra</strong> mesmo vendo o número em reais
              crescer no extrato bancário.
            </p>
          </NotionCallout>
        )}
      </section>
    </div>
  );
}
