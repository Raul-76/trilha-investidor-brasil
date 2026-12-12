export interface CompoundPoint {
  period: number;
  label: string;
  invested: number;
  total: number;
  interest: number;
  realTotal: number;
}

export interface CompoundResult {
  finalTotal: number;
  totalInvested: number;
  totalInterest: number;
  realFinalTotal: number;
  multiplier: number;
  interestSharePct: number;
  monthlyRatePct: number;
  annualRatePct: number;
  series: CompoundPoint[];
}

export function annualToMonthlyRate(annualPct: number): number {
  const annualDec = annualPct / 100;
  return (Math.pow(1 + annualDec, 1 / 12) - 1) * 100;
}

export function monthlyToAnnualRate(monthlyPct: number): number {
  const monthlyDec = monthlyPct / 100;
  return (Math.pow(1 + monthlyDec, 12) - 1) * 100;
}

export function calculateRealReturn(nominalPct: number, inflationPct: number): number {
  const nom = nominalPct / 100;
  const inf = inflationPct / 100;
  if (1 + inf <= 0) return 0;
  return ((1 + nom) / (1 + inf) - 1) * 100;
}

export function calculateCompoundInterest(params: {
  initialAmount: number;
  monthlyContribution: number;
  ratePct: number;
  ratePeriod: 'annual' | 'monthly';
  duration: number;
  durationUnit: 'years' | 'months';
  inflationPct?: number;
}): CompoundResult {
  const totalMonths = Math.max(
    1,
    Math.min(
      600,
      Math.round(params.durationUnit === 'years' ? params.duration * 12 : params.duration)
    )
  );

  const monthlyRatePct =
    params.ratePeriod === 'annual' ? annualToMonthlyRate(params.ratePct) : params.ratePct;
  const annualRatePct =
    params.ratePeriod === 'annual' ? params.ratePct : monthlyToAnnualRate(params.ratePct);

  const monthlyRate = monthlyRatePct / 100;
  const monthlyInflation =
    params.inflationPct && params.inflationPct > 0
      ? Math.pow(1 + params.inflationPct / 100, 1 / 12) - 1
      : 0;

  let balance = Math.max(0, params.initialAmount);
  let invested = Math.max(0, params.initialAmount);
  const contribution = Math.max(0, params.monthlyContribution);

  const showMonthlyPoints = totalMonths <= 24;
  const series: CompoundPoint[] = [
    {
      period: 0,
      label: showMonthlyPoints ? 'Mês 0' : 'Início',
      invested: round2(invested),
      total: round2(balance),
      interest: 0,
      realTotal: round2(balance),
    },
  ];

  for (let m = 1; m <= totalMonths; m++) {
    balance = balance * (1 + monthlyRate) + contribution;
    invested += contribution;
    const inflationFactor = monthlyInflation > 0 ? Math.pow(1 + monthlyInflation, m) : 1;
    const realBalance = balance / inflationFactor;

    const shouldRecord =
      showMonthlyPoints || m % 12 === 0 || m === totalMonths;

    if (shouldRecord) {
      const yearNum = m / 12;
      const label = showMonthlyPoints
        ? `Mês ${m}`
        : Number.isInteger(yearNum)
          ? `Ano ${yearNum}`
          : `${yearNum.toFixed(1).replace('.', ',')}a`;

      series.push({
        period: m,
        label,
        invested: round2(invested),
        total: round2(balance),
        interest: round2(Math.max(0, balance - invested)),
        realTotal: round2(realBalance),
      });
    }
  }

  const finalPoint = series[series.length - 1];
  const multiplier = invested > 0 ? finalPoint.total / invested : 1;
  const interestSharePct =
    finalPoint.total > 0 ? (finalPoint.interest / finalPoint.total) * 100 : 0;

  return {
    finalTotal: finalPoint.total,
    totalInvested: finalPoint.invested,
    totalInterest: finalPoint.interest,
    realFinalTotal: finalPoint.realTotal,
    multiplier,
    interestSharePct,
    monthlyRatePct,
    annualRatePct,
    series,
  };
}

export interface IrBracket {
  rate: number;
  label: string;
  range: string;
}

export function getRegressiveIrBracket(days: number): IrBracket {
  if (days <= 180) {
    return { rate: 22.5, label: '22,5%', range: 'Até 180 dias' };
  }
  if (days <= 360) {
    return { rate: 20.0, label: '20,0%', range: '181 a 360 dias' };
  }
  if (days <= 720) {
    return { rate: 17.5, label: '17,5%', range: '361 a 720 dias' };
  }
  return { rate: 15.0, label: '15,0%', range: 'Acima de 720 dias' };
}

// Tabela oficial de IOF regressivo sobre rendimentos (1 a 29 dias corridos)
const IOF_TABLE: Record<number, number> = {
  1: 96, 2: 93, 3: 90, 4: 86, 5: 83, 6: 80, 7: 76, 8: 73, 9: 70, 10: 66,
  11: 63, 12: 60, 13: 56, 14: 53, 15: 50, 16: 46, 17: 43, 18: 40, 19: 36, 20: 33,
  21: 30, 22: 26, 23: 23, 24: 20, 25: 16, 26: 13, 27: 10, 28: 6, 29: 3,
};

export function getIofRate(days: number): number {
  const rounded = Math.max(1, Math.floor(days));
  if (rounded >= 30) return 0;
  return IOF_TABLE[rounded] ?? 0;
}

export interface CdbVsLciResult {
  irBracket: IrBracket;
  iofRate: number;
  cdbAnnualGrossPct: number;
  cdbGrossTotal: number;
  cdbGrossProfit: number;
  cdbIofPaid: number;
  cdbIrPaid: number;
  cdbNetProfit: number;
  cdbNetTotal: number;
  cdbNetReturnPct: number;
  lciAnnualNetPct: number;
  lciNetProfit: number;
  lciNetTotal: number;
  lciNetReturnPct: number;
  winner: 'cdb' | 'lci' | 'tie';
  differenceReais: number;
  equivalentCdbPctForLci: number;
  equivalentLciPctForCdb: number;
}

export function compareCdbVsLci(params: {
  amount: number;
  days: number;
  cdiAnnualPct: number;
  cdbPctOfCdi: number;
  lciPctOfCdi: number;
}): CdbVsLciResult {
  const amount = Math.max(0, params.amount);
  const days = Math.max(1, Math.round(params.days));
  const years = days / 365;

  const irBracket = getRegressiveIrBracket(days);
  const iofRate = getIofRate(days);

  const cdbAnnualGrossPct = params.cdiAnnualPct * (params.cdbPctOfCdi / 100);
  const lciAnnualNetPct = params.cdiAnnualPct * (params.lciPctOfCdi / 100);

  const cdbGrossFactor = Math.pow(1 + cdbAnnualGrossPct / 100, years);
  const cdbGrossTotal = amount * cdbGrossFactor;
  const cdbGrossProfit = Math.max(0, cdbGrossTotal - amount);

  const cdbIofPaid = cdbGrossProfit * (iofRate / 100);
  const taxableAfterIof = Math.max(0, cdbGrossProfit - cdbIofPaid);
  const cdbIrPaid = taxableAfterIof * (irBracket.rate / 100);
  const cdbNetProfit = Math.max(0, cdbGrossProfit - cdbIofPaid - cdbIrPaid);
  const cdbNetTotal = amount + cdbNetProfit;
  const cdbNetReturnPct = amount > 0 ? (cdbNetProfit / amount) * 100 : 0;

  const lciNetFactor = Math.pow(1 + lciAnnualNetPct / 100, years);
  const lciNetTotal = amount * lciNetFactor;
  const lciNetProfit = Math.max(0, lciNetTotal - amount);
  const lciNetReturnPct = amount > 0 ? (lciNetProfit / amount) * 100 : 0;

  const effectiveTaxFactor = (1 - iofRate / 100) * (1 - irBracket.rate / 100);
  // Exact compound equivalence for the chosen period:
  // Target net return of LCI = lciNetFactor - 1
  // Needed gross return of CDB = (lciNetFactor - 1) / effectiveTaxFactor
  let equivalentCdbPctForLci = 0;
  let equivalentLciPctForCdb = 0;

  if (params.cdiAnnualPct > 0 && effectiveTaxFactor > 0) {
    const neededCdbGrossFactor = 1 + (lciNetFactor - 1) / effectiveTaxFactor;
    const neededCdbAnnualRate = (Math.pow(neededCdbGrossFactor, 1 / years) - 1) * 100;
    equivalentCdbPctForLci = (neededCdbAnnualRate / params.cdiAnnualPct) * 100;

    const cdbNetFactor = 1 + (cdbGrossFactor - 1) * effectiveTaxFactor;
    const equivalentLciAnnualRate = (Math.pow(cdbNetFactor, 1 / years) - 1) * 100;
    equivalentLciPctForCdb = (equivalentLciAnnualRate / params.cdiAnnualPct) * 100;
  }

  const diff = cdbNetTotal - lciNetTotal;
  const winner: 'cdb' | 'lci' | 'tie' =
    Math.abs(diff) < 0.01 ? 'tie' : diff > 0 ? 'cdb' : 'lci';

  return {
    irBracket,
    iofRate,
    cdbAnnualGrossPct,
    cdbGrossTotal: round2(cdbGrossTotal),
    cdbGrossProfit: round2(cdbGrossProfit),
    cdbIofPaid: round2(cdbIofPaid),
    cdbIrPaid: round2(cdbIrPaid),
    cdbNetProfit: round2(cdbNetProfit),
    cdbNetTotal: round2(cdbNetTotal),
    cdbNetReturnPct,
    lciAnnualNetPct,
    lciNetProfit: round2(lciNetProfit),
    lciNetTotal: round2(lciNetTotal),
    lciNetReturnPct,
    winner,
    differenceReais: round2(Math.abs(diff)),
    equivalentCdbPctForLci,
    equivalentLciPctForCdb,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export interface LossAsymmetryResult {
  lossPct: number;
  remainingCapital: number;
  lostAmount: number;
  requiredGainPct: number;
  yearsToRecover: number;
}

/**
 * Calcula a assimetria matemática das perdas (O Investidor Inteligente, Cap. 20):
 * perder L% exige uma alta de L / (1 - L) apenas para empatar o capital inicial.
 */
export function calculateLossAsymmetry(params: {
  initialCapital: number;
  lossPct: number;
  recoveryAnnualRatePct: number;
}): LossAsymmetryResult {
  const initialCapital = Math.max(100, params.initialCapital);
  const lossPct = Math.min(95, Math.max(1, params.lossPct));
  const rateDec = Math.max(0.005, params.recoveryAnnualRatePct / 100);

  const lossDec = lossPct / 100;
  const remainingFactor = 1 - lossDec;
  const remainingCapital = initialCapital * remainingFactor;
  const lostAmount = initialCapital - remainingCapital;
  const requiredGainPct = (1 / remainingFactor - 1) * 100;
  const yearsToRecover = Math.log(1 / remainingFactor) / Math.log(1 + rateDec);

  return {
    lossPct,
    remainingCapital: round2(remainingCapital),
    lostAmount: round2(lostAmount),
    requiredGainPct,
    yearsToRecover,
  };
}
