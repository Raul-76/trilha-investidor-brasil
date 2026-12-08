import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, Scale } from 'lucide-react';
import { SimulatorPreset } from '../../types/curriculum';
import { compareCdbVsLci } from '../../utils/financialMath';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { NotionCallout } from '../ui/NotionCallout';
import { NotionToggle } from '../ui/NotionToggle';

interface CdbVsLciSimulatorProps {
  preset?: SimulatorPreset;
  isDark: boolean;
}

export function CdbVsLciSimulator({ preset, isDark }: CdbVsLciSimulatorProps) {
  const [amount, setAmount] = useState(preset?.initialAmount ?? 20000);
  const [days, setDays] = useState(preset?.days ?? 365);
  const [cdiAnnualPct, setCdiAnnualPct] = useState(preset?.cdiRate ?? 11.15);
  const [cdbPctOfCdi, setCdbPctOfCdi] = useState(preset?.cdbPctCdi ?? 108);
  const [lciPctOfCdi, setLciPctOfCdi] = useState(preset?.lciPctCdi ?? 90);

  useEffect(() => {
    if (!preset) return;
    if (preset.initialAmount !== undefined) setAmount(preset.initialAmount);
    if (preset.days !== undefined) setDays(preset.days);
    if (preset.cdiRate !== undefined) setCdiAnnualPct(preset.cdiRate);
    if (preset.cdbPctCdi !== undefined) setCdbPctOfCdi(preset.cdbPctCdi);
    if (preset.lciPctCdi !== undefined) setLciPctOfCdi(preset.lciPctCdi);
  }, [preset]);

  const result = useMemo(
    () =>
      compareCdbVsLci({
        amount,
        days,
        cdiAnnualPct,
        cdbPctOfCdi,
        lciPctOfCdi,
      }),
    [amount, days, cdiAnnualPct, cdbPctOfCdi, lciPctOfCdi]
  );

  const chartData = [
    {
      name: `CDB ${cdbPctOfCdi}% (Bruto)`,
      profit: result.cdbGrossProfit,
      color: isDark ? '#5A6B7C' : '#9EB8D1',
    },
    {
      name: `CDB ${cdbPctOfCdi}% (Líquido)`,
      profit: result.cdbNetProfit,
      color: '#2383E2',
    },
    {
      name: `LCI/LCA ${lciPctOfCdi}% (Isenta)`,
      profit: result.lciNetProfit,
      color: '#2F854D',
    },
  ];

  const gridColor = isDark ? '#2E2E2E' : '#ECECE8';
  const tickColor = isDark ? '#8E8E89' : '#787774';

  return (
    <div className="space-y-6">
      {/* Quick Duration Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#8A8882] dark:text-[#8E8E89] mr-1">
          Prazos típicos (faixas de IR):
        </span>
        {[
          { label: '90 dias (IR 22,5%)', days: 90 },
          { label: '180 dias (IR 22,5%)', days: 180 },
          { label: '360 dias (IR 20%)', days: 360 },
          { label: '1 ano · 365d (IR 17,5%)', days: 365 },
          { label: '2 anos · 730d (IR 15%)', days: 730 },
          { label: '3 anos · 1095d (IR 15%)', days: 1095 },
        ].map((p) => (
          <button
            key={p.days}
            type="button"
            onClick={() => setDays(p.days)}
            className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
              days === p.days
                ? 'bg-[#37352F] text-white border-[#37352F] dark:bg-[#E6E6E4] dark:text-[#191919] dark:border-[#E6E6E4]'
                : 'border-[#E5E5E1] dark:border-[#323232] bg-white dark:bg-[#232323] text-[#57554F] dark:text-[#C5C5C1] hover:bg-[#F5F5F3] dark:hover:bg-[#2B2B2B]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <NumberBox
          label="Valor aplicado"
          value={amount}
          onChange={setAmount}
          prefix="R$"
          step={1000}
        />
        <NumberBox
          label="Prazo (dias corridos)"
          value={days}
          onChange={(v) => setDays(Math.max(1, Math.round(v)))}
          suffix="dias"
          min={1}
          step={30}
          helper={`Faixa IR: ${result.irBracket.label} (${result.irBracket.range})`}
        />
        <NumberBox
          label="Taxa CDI anual"
          value={cdiAnnualPct}
          onChange={setCdiAnnualPct}
          suffix="% a.a."
          step={0.1}
        />
        <NumberBox
          label="Taxa do CDB"
          value={cdbPctOfCdi}
          onChange={setCdbPctOfCdi}
          suffix="% CDI"
          step={1}
          helper={`Bruto: ${formatPercent(result.cdbAnnualGrossPct, 2)} a.a.`}
        />
        <NumberBox
          label="Taxa da LCI / LCA"
          value={lciPctOfCdi}
          onChange={setLciPctOfCdi}
          suffix="% CDI"
          step={1}
          helper={`Isento: ${formatPercent(result.lciAnnualNetPct, 2)} a.a.`}
        />
      </div>

      {result.iofRate > 0 && (
        <NotionCallout variant="warning" title={`Atenção: incidência de IOF (${result.iofRate}% do lucro no CDB)`}>
          <p>
            Para resgates com menos de 30 dias corridos, incide IOF regressivo sobre o
            rendimento do CDB antes mesmo do Imposto de Renda. Além disso, lembre-se que
            LCI e LCA possuem prazos mínimos legais de carência (em geral a partir de 9
            meses para novas emissões).
          </p>
        </NotionCallout>
      )}

      {/* Winner & Equivalence Banner */}
      <div
        className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          result.winner === 'lci'
            ? 'border-[#CEE2CC] dark:border-[#2C4635] bg-[#F3F8F2] dark:bg-[#19261E]'
            : result.winner === 'cdb'
              ? 'border-[#CEE3F0] dark:border-[#2A3F52] bg-[#F4F9FC] dark:bg-[#1B252E]'
              : 'border-[#E6E6E2] dark:border-[#323232] bg-[#FAFAFA] dark:bg-[#202020]'
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-lg bg-white dark:bg-[#262626] border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0">
            {result.winner === 'tie' ? (
              <Scale className="w-4 h-4 text-[#787774]" />
            ) : (
              <Award
                className={`w-4 h-4 ${
                  result.winner === 'lci'
                    ? 'text-[#2B7344] dark:text-[#6EC58B]'
                    : 'text-[#1D6FB8] dark:text-[#73B7F0]'
                }`}
              />
            )}
          </span>
          <div>
            <p className="text-[15px] font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              {result.winner === 'lci' &&
                `LCI/LCA de ${lciPctOfCdi}% do CDI vence por ${formatCurrency(result.differenceReais)} líquidos`}
              {result.winner === 'cdb' &&
                `CDB de ${cdbPctOfCdi}% do CDI vence por ${formatCurrency(result.differenceReais)} líquidos`}
              {result.winner === 'tie' &&
                'Empate técnico! Ambos entregam o mesmo resultado líquido.'}
            </p>
            <p className="mt-1 text-xs text-[#5C5A54] dark:text-[#B8B8B3] leading-relaxed">
              Neste prazo ({days} dias · IR de {result.irBracket.label}), uma LCI/LCA de{' '}
              <strong className="font-mono">{lciPctOfCdi}% do CDI</strong> equivale a um CDB
              tributado de{' '}
              <strong className="font-mono text-[#1D6FB8] dark:text-[#73B7F0]">
                {formatPercent(result.equivalentCdbPctForLci, 1)} do CDI
              </strong>
              . Já o CDB de <strong className="font-mono">{cdbPctOfCdi}%</strong> equivale a
              uma LCI/LCA de{' '}
              <strong className="font-mono text-[#2B7344] dark:text-[#6EC58B]">
                {formatPercent(result.equivalentLciPctForCdb, 1)} do CDI
              </strong>
              .
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-side Breakdown + BarChart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* CDB Breakdown */}
        <div className="lg:col-span-4 rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              CDB ({cdbPctOfCdi}% do CDI)
            </h4>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#E7F3F8] dark:bg-[#1C2C38] text-[#1D6FB8] dark:text-[#73B7F0]">
              IR {result.irBracket.label}
            </span>
          </div>

          <dl className="space-y-2 text-xs tabular-nums">
            <Row label="Valor aplicado" value={formatCurrency(amount)} />
            <Row label="Rendimento bruto" value={`+${formatCurrency(result.cdbGrossProfit)}`} />
            {result.cdbIofPaid > 0 && (
              <Row
                label={`IOF (${result.iofRate}%)`}
                value={`−${formatCurrency(result.cdbIofPaid)}`}
                danger
              />
            )}
            <Row
              label={`IR retido (${result.irBracket.label})`}
              value={`−${formatCurrency(result.cdbIrPaid)}`}
              danger
            />
            <div className="pt-2 border-t border-[#EFEFED] dark:border-[#2E2E2E]">
              <Row
                label="Lucro líquido"
                value={`+${formatCurrency(result.cdbNetProfit)} (${formatPercent(result.cdbNetReturnPct, 2)})`}
                bold
              />
              <Row
                label="Saldo final líquido"
                value={formatCurrency(result.cdbNetTotal)}
                bold
              />
            </div>
          </dl>
        </div>

        {/* LCI/LCA Breakdown */}
        <div className="lg:col-span-4 rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              LCI / LCA ({lciPctOfCdi}% do CDI)
            </h4>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#EDF3EC] dark:bg-[#1C2C22] text-[#2B7344] dark:text-[#6EC58B]">
              Isenta de IR
            </span>
          </div>

          <dl className="space-y-2 text-xs tabular-nums">
            <Row label="Valor aplicado" value={formatCurrency(amount)} />
            <Row label="Rendimento bruto" value={`+${formatCurrency(result.lciNetProfit)}`} />
            <Row label="Imposto de Renda (PF)" value="R$ 0,00" />
            <div className="pt-2 border-t border-[#EFEFED] dark:border-[#2E2E2E]">
              <Row
                label="Lucro líquido"
                value={`+${formatCurrency(result.lciNetProfit)} (${formatPercent(result.lciNetReturnPct, 2)})`}
                bold
              />
              <Row
                label="Saldo final líquido"
                value={formatCurrency(result.lciNetTotal)}
                bold
              />
            </div>
          </dl>
        </div>

        {/* Visual Bar Chart */}
        <div className="lg:col-span-4 rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-4 sm:p-5 flex flex-col">
          <h4 className="text-sm font-bold text-[#2E2C27] dark:text-[#F1F1EF] mb-1">
            Comparativo do Lucro (R$)
          </h4>
          <p className="text-[11.5px] text-[#787774] dark:text-[#9A9A95] mb-3">
            Rendimento gerado no período (excluindo o principal)
          </p>

          <div className="flex-1 min-h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: tickColor }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                  interval={0}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: tickColor }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tickFormatter={(v: number) =>
                    v >= 1000 ? `R$ ${(v / 1000).toFixed(1)}k` : `R$ ${v}`
                  }
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }}
                  content={({ active, payload }) => {
                    if (!active || !payload || !payload.length) return null;
                    const item = payload[0].payload as { name: string; profit: number };
                    return (
                      <div className="rounded-lg border border-[#E5E5E1] dark:border-[#363636] bg-white dark:bg-[#252525] px-3 py-2 shadow-md text-xs">
                        <p className="font-medium text-[#2E2C27] dark:text-[#F1F1EF]">
                          {item.name}
                        </p>
                        <p className="font-mono font-semibold text-[#1D6FB8] dark:text-[#73B7F0] mt-0.5">
                          +{formatCurrency(item.profit)}
                        </p>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="profit" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reference IR Table Toggle */}
      <NotionToggle title="Consultar Tabela Regressiva de IR da Renda Fixa" badge="Referência">
        <div className="overflow-x-auto -ml-4 sm:ml-0">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E8E8E4] dark:border-[#303030] text-[#787774]">
                <th className="py-2 pr-4 font-semibold">Prazo da aplicação</th>
                <th className="py-2 pr-4 font-semibold">Alíquota de IR (sobre o lucro)</th>
                <th className="py-2 font-semibold">Fator aproximado (LCI → CDB)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F2EE] dark:divide-[#2A2A2A]">
              <tr>
                <td className="py-2 pr-4">Até 180 dias (até 6 meses)</td>
                <td className="py-2 pr-4 font-mono font-semibold">22,5%</td>
                <td className="py-2 text-[#6B6963] dark:text-[#A1A19D]">
                  Divida a taxa da LCI por 0,775 (ex: 85% LCI ≈ 109,7% CDB)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">De 181 a 360 dias (6 meses a 1 ano)</td>
                <td className="py-2 pr-4 font-mono font-semibold">20,0%</td>
                <td className="py-2 text-[#6B6963] dark:text-[#A1A19D]">
                  Divida a taxa da LCI por 0,80 (ex: 88% LCI ≈ 110,0% CDB)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">De 361 a 720 dias (1 a 2 anos)</td>
                <td className="py-2 pr-4 font-mono font-semibold">17,5%</td>
                <td className="py-2 text-[#6B6963] dark:text-[#A1A19D]">
                  Divida a taxa da LCI por 0,825 (ex: 90% LCI ≈ 109,1% CDB)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Acima de 720 dias (mais de 2 anos)</td>
                <td className="py-2 pr-4 font-mono font-semibold text-[#2B7344] dark:text-[#6EC58B]">
                  15,0%
                </td>
                <td className="py-2 text-[#6B6963] dark:text-[#A1A19D]">
                  Divida a taxa da LCI por 0,85 (ex: 90% LCI ≈ 105,9% CDB)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </NotionToggle>
    </div>
  );
}

function NumberBox({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  step = 1,
  helper,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  step?: number;
  helper?: string;
}) {
  return (
    <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] p-3.5">
      <label className="block text-[11.5px] font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5">
        {label}
      </label>
      <div className="flex items-baseline gap-1">
        {prefix && <span className="text-xs font-mono text-[#8A8882]">{prefix}</span>}
        <input
          type="number"
          min={min}
          step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => onChange(Math.max(min, Number(e.target.value)))}
          className="w-full bg-transparent text-base font-bold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
        />
        {suffix && (
          <span className="text-[11px] font-mono text-[#8A8882] shrink-0">{suffix}</span>
        )}
      </div>
      {helper && (
        <p className="mt-1 text-[10.5px] text-[#8A8882] dark:text-[#8E8E89] truncate">
          {helper}
        </p>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  danger,
  bold,
}: {
  label: string;
  value: string;
  danger?: boolean;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-[#6B6963] dark:text-[#A1A19D]">{label}</dt>
      <dd
        className={`font-mono ${
          danger
            ? 'text-[#B8403A] dark:text-[#EE8D88]'
            : bold
              ? 'font-bold text-[#2E2C27] dark:text-[#F1F1EF]'
              : 'text-[#37352F] dark:text-[#DCDCD8]'
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
