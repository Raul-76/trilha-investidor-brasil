import { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SimulatorPreset } from '../../types/curriculum';
import { calculateCompoundInterest } from '../../utils/financialMath';
import {
  formatCurrency,
  formatCurrencyCompact,
  formatNumber,
  formatPercent,
} from '../../utils/formatters';
import { NotionToggle } from '../ui/NotionToggle';

interface CompoundSimulatorProps {
  preset?: SimulatorPreset;
  isDark: boolean;
}

export function CompoundSimulator({ preset, isDark }: CompoundSimulatorProps) {
  const [initialAmount, setInitialAmount] = useState(preset?.initialAmount ?? 5000);
  const [monthlyContribution, setMonthlyContribution] = useState(
    preset?.monthlyContribution ?? 500
  );
  const [ratePct, setRatePct] = useState(preset?.annualRate ?? 10.5);
  const [ratePeriod, setRatePeriod] = useState<'annual' | 'monthly'>('annual');
  const [duration, setDuration] = useState(preset?.years ?? 15);
  const [durationUnit, setDurationUnit] = useState<'years' | 'months'>('years');
  const [discountInflation, setDiscountInflation] = useState(false);
  const [inflationPct, setInflationPct] = useState(4.5);

  useEffect(() => {
    if (!preset) return;
    if (preset.initialAmount !== undefined) setInitialAmount(preset.initialAmount);
    if (preset.monthlyContribution !== undefined)
      setMonthlyContribution(preset.monthlyContribution);
    if (preset.annualRate !== undefined) {
      setRatePeriod('annual');
      setRatePct(preset.annualRate);
    }
    if (preset.years !== undefined) {
      setDurationUnit('years');
      setDuration(preset.years);
    }
  }, [preset]);

  const result = useMemo(
    () =>
      calculateCompoundInterest({
        initialAmount,
        monthlyContribution,
        ratePct,
        ratePeriod,
        duration,
        durationUnit,
        inflationPct: discountInflation ? inflationPct : 0,
      }),
    [
      initialAmount,
      monthlyContribution,
      ratePct,
      ratePeriod,
      duration,
      durationUnit,
      discountInflation,
      inflationPct,
    ]
  );

  const applyQuickPreset = (p: {
    initial: number;
    monthly: number;
    rate: number;
    years: number;
  }) => {
    setInitialAmount(p.initial);
    setMonthlyContribution(p.monthly);
    setRatePeriod('annual');
    setRatePct(p.rate);
    setDurationUnit('years');
    setDuration(p.years);
  };

  const gridColor = isDark ? '#2E2E2E' : '#ECECE8';
  const tickColor = isDark ? '#8E8E89' : '#787774';

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#8A8882] dark:text-[#8E8E89] mr-1">
          Cenários prontos:
        </span>
        {[
          {
            label: 'Reserva (R$ 600/mês · 3 anos)',
            initial: 0,
            monthly: 600,
            rate: 9.5,
            years: 3,
          },
          {
            label: 'Longo Prazo (R$ 500/mês · 20 anos)',
            initial: 10000,
            monthly: 500,
            rate: 10,
            years: 20,
          },
          {
            label: 'Aposentadoria (R$ 1.000/mês · 30 anos)',
            initial: 15000,
            monthly: 1000,
            rate: 10.5,
            years: 30,
          },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyQuickPreset(p)}
            className="px-2.5 py-1 rounded-md text-xs border border-[#E5E5E1] dark:border-[#323232] bg-white dark:bg-[#232323] text-[#57554F] dark:text-[#C5C5C1] hover:bg-[#F5F5F3] dark:hover:bg-[#2B2B2B] transition-colors cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <InputField
          label="Aporte inicial (R$)"
          value={initialAmount}
          onChange={setInitialAmount}
          min={0}
          step={500}
          prefix="R$"
        />
        <InputField
          label="Aporte mensal (R$)"
          value={monthlyContribution}
          onChange={setMonthlyContribution}
          min={0}
          step={100}
          prefix="R$"
        />

        <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-3.5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]">
              Taxa de juros
            </label>
            <div className="inline-flex rounded bg-[#F1F1EF] dark:bg-[#2C2C2C] p-0.5 text-[10.5px]">
              <button
                type="button"
                onClick={() => setRatePeriod('annual')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  ratePeriod === 'annual'
                    ? 'bg-white dark:bg-[#3A3A3A] font-medium text-[#2E2C27] dark:text-white shadow-2xs'
                    : 'text-[#787774]'
                }`}
              >
                a.a.
              </button>
              <button
                type="button"
                onClick={() => setRatePeriod('monthly')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  ratePeriod === 'monthly'
                    ? 'bg-white dark:bg-[#3A3A3A] font-medium text-[#2E2C27] dark:text-white shadow-2xs'
                    : 'text-[#787774]'
                }`}
              >
                a.m.
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={0}
              max={ratePeriod === 'annual' ? 100 : 15}
              step={0.1}
              value={Number.isNaN(ratePct) ? '' : ratePct}
              onChange={(e) => setRatePct(Math.max(0, Number(e.target.value)))}
              className="w-full bg-transparent text-base font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
            />
            <span className="text-xs font-mono text-[#8A8882]">%</span>
          </div>
          <p className="mt-1 text-[11px] text-[#8A8882] dark:text-[#8E8E89] font-mono tabular-nums">
            {ratePeriod === 'annual'
              ? `≈ ${formatPercent(result.monthlyRatePct, 3)} a.m.`
              : `≈ ${formatPercent(result.annualRatePct, 2)} a.a.`}
          </p>
        </div>

        <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-3.5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label className="text-xs font-medium text-[#6B6963] dark:text-[#A1A19D]">
              Prazo
            </label>
            <div className="inline-flex rounded bg-[#F1F1EF] dark:bg-[#2C2C2C] p-0.5 text-[10.5px]">
              <button
                type="button"
                onClick={() => setDurationUnit('years')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  durationUnit === 'years'
                    ? 'bg-white dark:bg-[#3A3A3A] font-medium text-[#2E2C27] dark:text-white shadow-2xs'
                    : 'text-[#787774]'
                }`}
              >
                Anos
              </button>
              <button
                type="button"
                onClick={() => setDurationUnit('months')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  durationUnit === 'months'
                    ? 'bg-white dark:bg-[#3A3A3A] font-medium text-[#2E2C27] dark:text-white shadow-2xs'
                    : 'text-[#787774]'
                }`}
              >
                Meses
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={durationUnit === 'years' ? 50 : 600}
              step={1}
              value={Number.isNaN(duration) ? '' : duration}
              onChange={(e) => setDuration(Math.max(1, Number(e.target.value)))}
              className="w-full bg-transparent text-base font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
            />
            <span className="text-xs text-[#8A8882]">
              {durationUnit === 'years' ? 'anos' : 'meses'}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={durationUnit === 'years' ? 40 : 120}
            value={Math.min(duration, durationUnit === 'years' ? 40 : 120)}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="mt-2 w-full accent-[#2383E2] cursor-pointer h-1.5"
          />
        </div>
      </div>

      {/* Optional Inflation Adjustment Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border border-[#EAEAE6] dark:border-[#2E2E2E] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <label className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] text-[#4A4842] dark:text-[#CFCFCB] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={discountInflation}
            onChange={(e) => setDiscountInflation(e.target.checked)}
            className="rounded accent-[#2383E2] w-4 h-4 cursor-pointer"
          />
          <span>
            Simular desconto da inflação (mostrar <strong>poder de compra real</strong> em
            valores de hoje)
          </span>
        </label>

        {discountInflation && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#787774] dark:text-[#9A9A95]">IPCA médio anual:</span>
            <input
              type="number"
              min={0}
              max={30}
              step={0.1}
              value={inflationPct}
              onChange={(e) => setInflationPct(Math.max(0, Number(e.target.value)))}
              className="w-16 px-2 py-1 rounded border border-[#DFDFDB] dark:border-[#363636] bg-white dark:bg-[#262626] font-mono text-xs tabular-nums text-right"
            />
            <span className="font-mono text-[#787774]">% a.a.</span>
          </div>
        )}
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiCard
          label="Valor Final Acumulado"
          value={formatCurrency(result.finalTotal)}
          subtext={`Multiplicador: ${formatNumber(result.multiplier, 2)}x o investido`}
          accent="blue"
        />
        <KpiCard
          label="Total Investido (seu bolso)"
          value={formatCurrency(result.totalInvested)}
          subtext={`${formatPercent(100 - result.interestSharePct, 1)} do saldo final`}
          accent="neutral"
        />
        <KpiCard
          label="Total em Juros Compostos"
          value={formatCurrency(result.totalInterest)}
          subtext={`${formatPercent(result.interestSharePct, 1)} veio dos juros`}
          accent="emerald"
        />
        <KpiCard
          label={discountInflation ? 'Poder de Compra Real Hoje' : 'Taxa Mensal Equivalente'}
          value={
            discountInflation
              ? formatCurrency(result.realFinalTotal)
              : formatPercent(result.monthlyRatePct, 3)
          }
          subtext={
            discountInflation
              ? `Descontando ${formatPercent(inflationPct, 1)} a.a. de IPCA`
              : `Equivale a ${formatPercent(result.annualRatePct, 2)} ao ano`
          }
          accent={discountInflation ? 'amber' : 'neutral'}
        />
      </div>

      {/* Interactive Recharts Area Chart */}
      <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-[15px] font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
              Evolução do Patrimônio: Investido vs. Juros Compostos
            </h3>
            <p className="text-xs text-[#787774] dark:text-[#9A9A95]">
              Passe o mouse sobre o gráfico para inspecionar cada período em Reais (R$)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6963] dark:text-[#A8A8A3]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#2383E2] dark:bg-[#5BA4EE]" />
              Patrimônio total
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#9B9A97] dark:bg-[#7A7A76]" />
              Total investido
            </span>
            {discountInflation && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#D28A1C] dark:bg-[#E5B45B]" />
                Poder de compra real
              </span>
            )}
          </div>
        </div>

        <div className="h-[300px] sm:h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={result.series}
              margin={{ top: 10, right: 12, left: 4, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2383E2" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#2383E2" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradInvested" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8E8D89" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#8E8D89" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
                minTickGap={22}
              />
              <YAxis
                tickFormatter={(val: number) => formatCurrencyCompact(val)}
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={false}
                tickLine={false}
                width={76}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const point = payload[0].payload as {
                    invested: number;
                    total: number;
                    interest: number;
                    realTotal: number;
                  };
                  return (
                    <div className="rounded-lg border border-[#E5E5E1] dark:border-[#363636] bg-white dark:bg-[#252525] p-3 shadow-lg text-xs space-y-1.5">
                      <p className="font-semibold text-[#2E2C27] dark:text-[#F1F1EF] border-b border-[#EFEFED] dark:border-[#333] pb-1">
                        {label}
                      </p>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#6B6963] dark:text-[#A1A19D]">
                          Patrimônio total:
                        </span>
                        <span className="font-mono font-semibold text-[#1D6FB8] dark:text-[#73B7F0] tabular-nums">
                          {formatCurrency(point.total)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#6B6963] dark:text-[#A1A19D]">
                          Total investido:
                        </span>
                        <span className="font-mono font-medium text-[#37352F] dark:text-[#DCDCD8] tabular-nums">
                          {formatCurrency(point.invested)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#6B6963] dark:text-[#A1A19D]">
                          Juros acumulados:
                        </span>
                        <span className="font-mono font-semibold text-[#2B7344] dark:text-[#6EC58B] tabular-nums">
                          +{formatCurrency(point.interest)}
                        </span>
                      </div>
                      {discountInflation && (
                        <div className="flex items-center justify-between gap-5 pt-1 border-t border-[#EFEFED] dark:border-[#333]">
                          <span className="text-[#9A6012] dark:text-[#E5B869]">
                            Valor real hoje:
                          </span>
                          <span className="font-mono font-semibold text-[#9A6012] dark:text-[#E5B869] tabular-nums">
                            {formatCurrency(point.realTotal)}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#2383E2"
                strokeWidth={2.2}
                fill="url(#gradTotal)"
              />
              <Area
                type="monotone"
                dataKey="invested"
                stroke={isDark ? '#8E8E89' : '#787774'}
                strokeWidth={1.8}
                strokeDasharray="4 4"
                fill="url(#gradInvested)"
              />
              {discountInflation && (
                <Area
                  type="monotone"
                  dataKey="realTotal"
                  stroke="#D28A1C"
                  strokeWidth={1.8}
                  fill="none"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Collapsible Period-by-Period Table */}
      <NotionToggle
        title="Ver tabela detalhada período a período"
        badge={`${result.series.length - 1} marcos`}
      >
        <div className="overflow-x-auto -ml-4 sm:ml-0">
          <table className="w-full text-left border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[#E8E8E4] dark:border-[#303030] text-[#787774] dark:text-[#9A9A95]">
                <th className="py-2 pr-4 font-semibold">Período</th>
                <th className="py-2 pr-4 font-semibold text-right">Total Investido</th>
                <th className="py-2 pr-4 font-semibold text-right">Juros Acumulados</th>
                <th className="py-2 pr-4 font-semibold text-right">Patrimônio Total</th>
                {discountInflation && (
                  <th className="py-2 font-semibold text-right">Poder Real Hoje</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F2EE] dark:divide-[#2A2A2A] font-mono">
              {result.series.map((row) => (
                <tr key={row.period}>
                  <td className="py-2 pr-4 font-sans font-medium text-[#37352F] dark:text-[#E2E2DE]">
                    {row.label}
                  </td>
                  <td className="py-2 pr-4 text-right text-[#6B6963] dark:text-[#A8A8A3]">
                    {formatCurrency(row.invested)}
                  </td>
                  <td className="py-2 pr-4 text-right text-[#2B7344] dark:text-[#6EC58B]">
                    +{formatCurrency(row.interest)}
                  </td>
                  <td className="py-2 pr-4 text-right font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
                    {formatCurrency(row.total)}
                  </td>
                  {discountInflation && (
                    <td className="py-2 text-right text-[#9A6012] dark:text-[#E5B869]">
                      {formatCurrency(row.realTotal)}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NotionToggle>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  min = 0,
  step = 100,
  prefix,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  step?: number;
  prefix?: string;
}) {
  return (
    <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-3.5">
      <label className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5">
        {label}
      </label>
      <div className="flex items-center gap-1.5">
        {prefix && <span className="text-xs font-mono text-[#8A8882]">{prefix}</span>}
        <input
          type="number"
          min={min}
          step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => onChange(Math.max(min, Number(e.target.value)))}
          className="w-full bg-transparent text-base font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
        />
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  subtext,
  accent,
}: {
  label: string;
  value: string;
  subtext: string;
  accent: 'blue' | 'emerald' | 'amber' | 'neutral';
}) {
  const styles = {
    blue: 'border-[#CEE3F0] dark:border-[#2A3F52] bg-[#F4F9FC] dark:bg-[#1B252E]',
    emerald: 'border-[#D2E4D0] dark:border-[#2B4333] bg-[#F5FAF4] dark:bg-[#19251D]',
    amber: 'border-[#EFE0B5] dark:border-[#493C25] bg-[#FDF9EE] dark:bg-[#262118]',
    neutral: 'border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#202020]',
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[accent]}`}>
      <p className="text-[11.5px] font-medium text-[#6B6963] dark:text-[#A8A8A3]">
        {label}
      </p>
      <p className="mt-1 text-lg sm:text-xl font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] truncate">
        {value}
      </p>
      <p className="mt-1 text-[11px] text-[#787774] dark:text-[#9A9A95]">{subtext}</p>
    </div>
  );
}
