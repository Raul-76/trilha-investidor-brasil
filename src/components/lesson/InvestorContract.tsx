import { useState } from 'react';
import { Check, CheckCircle2, Edit3, FileSignature, RotateCcw, ShieldCheck } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { formatCurrency } from '../../utils/formatters';

interface InvestorContractData {
  investorName: string;
  monthlyContribution: number;
  horizonYears: number;
  maxDropCommitment: number;
  pledges: boolean[];
  signedAt: string | null;
}

const PLEDGE_TEXTS = [
  'Manterei minha reserva de emergência intacta (em liquidez diária e segura) antes de expor dinheiro a oscilações.',
  'Farei aportes mensais regulares no piloto automático (custo médio), sem tentar adivinhar o topo ou o fundo do mercado.',
  'Não comprarei ativos por euforia/moda nem venderei investimentos de longo prazo em pânico diante do Sr. Mercado.',
  'Focarei apenas no que controlo: custos baixos, prazos alinhados aos objetivos, diversificação e meu comportamento.',
];

const DEFAULT_CONTRACT: InvestorContractData = {
  investorName: '',
  monthlyContribution: 500,
  horizonYears: 10,
  maxDropCommitment: 30,
  pledges: [true, true, true, true],
  signedAt: null,
};

function formatPtBrDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function InvestorContract() {
  const [contract, setContract] = useLocalStorage<InvestorContractData>(
    'trilha-investidor-contract-v1',
    DEFAULT_CONTRACT
  );
  const [isEditing, setIsEditing] = useState(!contract.signedAt);
  const [validationError, setValidationError] = useState<string | null>(null);

  const allPledgesChecked = contract.pledges.every(Boolean);

  const togglePledge = (index: number) => {
    setContract((prev) => ({
      ...prev,
      pledges: prev.pledges.map((v, i) => (i === index ? !v : v)),
    }));
    setValidationError(null);
  };

  const handleSign = () => {
    const trimmedName = contract.investorName.trim();
    if (!trimmedName) {
      setValidationError('Escreva seu nome para assinar o Contrato do Investidor.');
      return;
    }
    if (!allPledgesChecked) {
      setValidationError('Marque os 4 compromissos comportamentais antes de assinar.');
      return;
    }
    setValidationError(null);
    setContract((prev) => ({
      ...prev,
      investorName: trimmedName,
      signedAt: new Date().toISOString(),
    }));
    setIsEditing(false);
  };

  const handleReset = () => {
    setContract(DEFAULT_CONTRACT);
    setIsEditing(true);
    setValidationError(null);
  };

  const showSignedCard = Boolean(contract.signedAt) && !isEditing;

  return (
    <section
      aria-label="Contrato do Investidor Interativo"
      className="rounded-xl border border-[#E5E5E1] dark:border-[#303030] bg-white dark:bg-[#1E1E1E] overflow-hidden"
    >
      {/* Card Header */}
      <div className="px-5 py-4 bg-[#F7F7F5] dark:bg-[#242424] border-b border-[#EAEAE6] dark:border-[#2F2F2F] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-[#EDF3EC] dark:bg-[#1C2C22] border border-[#D2E4D0] dark:border-[#2B4333] flex items-center justify-center text-[#2B7344] dark:text-[#6EC58B]">
            <FileSignature className="w-4 h-4" />
          </span>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#787774] dark:text-[#9A9A95]">
              Prática Comportamental · Jason Zweig (Cap. 8)
            </span>
            <h3 className="text-[15.5px] font-bold text-[#2E2C27] dark:text-[#F1F1EF]">
              Meu Contrato do Investidor
            </h3>
          </div>
        </div>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F1F1EF] dark:bg-[#2E2E2E] text-[#6B6963] dark:text-[#A8A8A3]">
          Salvo no navegador
        </span>
      </div>

      {showSignedCard ? (
        /* Signed Editorial Certificate View */
        <div className="p-5 sm:p-7 space-y-5">
          <div className="rounded-xl border border-[#D3E5D1] dark:border-[#2C4534] bg-[#FAFDF9] dark:bg-[#18221B] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCECDC] dark:border-[#283E2F]">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#225C36] dark:text-[#8CD9A5]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Compromisso Assinado e Ativo</span>
              </div>
              {contract.signedAt && (
                <span className="text-xs text-[#5E7C67] dark:text-[#8EB39A]">
                  {formatPtBrDate(contract.signedAt)}
                </span>
              )}
            </div>

            <p className="text-[15px] leading-[1.78] text-[#2E2C27] dark:text-[#E8E8E4]">
              Eu,{' '}
              <strong className="font-bold underline decoration-[#2B7344]/40 dark:decoration-[#6EC58B]/40 underline-offset-4">
                {contract.investorName}
              </strong>
              , comprometo-me a investir como um <strong>Investidor Inteligente</strong>,
              aportando{' '}
              <strong className="font-mono text-[#225C36] dark:text-[#8CD9A5]">
                {formatCurrency(contract.monthlyContribution)}/mês
              </strong>{' '}
              com disciplina e horizonte mínimo de{' '}
              <strong className="font-mono text-[#225C36] dark:text-[#8CD9A5]">
                {contract.horizonYears} {contract.horizonYears === 1 ? 'ano' : 'anos'}
              </strong>{' '}
              para minhas metas de longo prazo. Mesmo que o mercado sofra uma queda
              temporária de{' '}
              <strong className="font-mono text-[#225C36] dark:text-[#8CD9A5]">
                −{contract.maxDropCommitment}%
              </strong>
              , não venderei bons ativos por pânico nem abandonarei meu plano.
            </p>

            <ul className="space-y-2 pt-1">
              {PLEDGE_TEXTS.map((pledge, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#3E5545] dark:text-[#BFD7C6]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#2B7344] dark:text-[#6EC58B] shrink-0 mt-0.5" />
                  <span>{pledge}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-2 border-t border-[#DCECDC] dark:border-[#283E2F] flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="block text-[10.5px] uppercase tracking-wider text-[#6D8574] dark:text-[#88A893]">
                  Assinatura do Investidor
                </span>
                <p className="mt-0.5 text-lg font-semibold italic text-[#2E2C27] dark:text-[#F1F1EF] tracking-tight">
                  {contract.investorName}
                </p>
              </div>
              <p className="text-[11.5px] italic text-[#5E7C67] dark:text-[#8EB39A] max-w-[300px] sm:text-right">
                “O principal problema do investidor — e seu pior inimigo — provavelmente é
                ele mesmo.” — Benjamin Graham
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] text-[#4A4842] dark:text-[#D2D2CE] hover:bg-[#F5F5F3] dark:hover:bg-[#282828] transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Editar compromisso
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#8A8882] hover:text-[#B8403A] dark:hover:text-[#EE8D88] hover:bg-[#F7F7F5] dark:hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar contrato
            </button>
          </div>
        </div>
      ) : (
        /* Interactive Editing Form */
        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-[13.5px] leading-relaxed text-[#57554F] dark:text-[#C5C5C1]">
            No Capítulo 8 de <em>O Investidor Inteligente</em>, Jason Zweig recomenda
            colocar suas regras no papel <strong>antes</strong> da próxima crise — quando
            sua mente está calma. Preencha seu compromisso pessoal abaixo (salvo apenas no
            seu navegador):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1 rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
              <label
                htmlFor="contract-name"
                className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5"
              >
                Seu nome
              </label>
              <input
                id="contract-name"
                type="text"
                value={contract.investorName}
                onChange={(e) => {
                  setContract((prev) => ({ ...prev, investorName: e.target.value }));
                  setValidationError(null);
                }}
                placeholder="Ex: Maria Oliveira"
                className="w-full bg-transparent text-sm font-medium text-[#2E2C27] dark:text-[#F1F1EF] placeholder-[#A5A4A0] focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
              <label
                htmlFor="contract-monthly"
                className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5"
              >
                Aporte mensal planejado
              </label>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono text-[#8A8882]">R$</span>
                <input
                  id="contract-monthly"
                  type="number"
                  min={50}
                  step={50}
                  value={
                    Number.isNaN(contract.monthlyContribution)
                      ? ''
                      : contract.monthlyContribution
                  }
                  onChange={(e) =>
                    setContract((prev) => ({
                      ...prev,
                      monthlyContribution: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#222222] p-3.5">
              <label
                htmlFor="contract-horizon"
                className="block text-xs font-medium text-[#6B6963] dark:text-[#A1A19D] mb-1.5"
              >
                Horizonte mínimo (longo prazo)
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="contract-horizon"
                  type="number"
                  min={1}
                  max={50}
                  step={1}
                  value={Number.isNaN(contract.horizonYears) ? '' : contract.horizonYears}
                  onChange={(e) =>
                    setContract((prev) => ({
                      ...prev,
                      horizonYears: Math.min(50, Math.max(1, Number(e.target.value))),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-semibold font-mono tabular-nums text-[#2E2C27] dark:text-[#F1F1EF] focus:outline-none"
                />
                <span className="text-xs text-[#8A8882]">anos</span>
              </div>
            </div>
          </div>

          {/* Market Drop Commitment Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#EFEFED] dark:border-[#2C2C2C] bg-[#FAFAFA] dark:bg-[#222222] px-4 py-3">
            <span className="text-xs text-[#57554F] dark:text-[#C5C5C1]">
              Compromisso contra o Sr. Mercado — não venderei por pânico diante de queda de:
            </span>
            <div className="flex items-center gap-1.5">
              {[20, 30, 40, 50].map((drop) => {
                const selected = contract.maxDropCommitment === drop;
                return (
                  <button
                    key={drop}
                    type="button"
                    onClick={() =>
                      setContract((prev) => ({ ...prev, maxDropCommitment: drop }))
                    }
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#37352F] dark:bg-[#E6E6E4] text-white dark:text-[#191919] border-[#37352F] dark:border-[#E6E6E4]'
                        : 'bg-white dark:bg-[#262626] text-[#5C5A54] dark:text-[#B4B4AE] border-[#E5E5E1] dark:border-[#343434] hover:bg-[#F3F3F1] dark:hover:bg-[#2D2D2D]'
                    }`}
                  >
                    −{drop}%
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Behavioral Pledges */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A8882] dark:text-[#8E8E89]">
              Cláusulas de disciplina (marque todas para assinar)
            </span>
            {PLEDGE_TEXTS.map((pledge, idx) => {
              const checked = contract.pledges[idx] ?? false;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePledge(idx)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#CEE2CC] dark:border-[#2C4635] bg-[#F5FAF4] dark:bg-[#19251D]'
                      : 'border-[#EAEAE6] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] hover:bg-[#FAFAFA] dark:hover:bg-[#252525]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border shrink-0 transition-colors ${
                      checked
                        ? 'bg-[#2B7344] dark:bg-[#58B97B] border-[#2B7344] dark:border-[#58B97B] text-white dark:text-[#121F17]'
                        : 'border-[#CFCFC9] dark:border-[#4A4A4A] bg-white dark:bg-[#191919]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-[#37352F] dark:text-[#DCDCD8]">
                    {pledge}
                  </span>
                </button>
              );
            })}
          </div>

          {validationError && (
            <p className="text-xs font-medium text-[#B8403A] dark:text-[#EE8D88]">
              {validationError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleSign}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#2B7344] hover:bg-[#235F38] dark:bg-[#4FA66E] dark:hover:bg-[#5CB67C] text-white dark:text-[#111D15] transition-colors cursor-pointer"
            >
              <FileSignature className="w-4 h-4" />
              Assinar meu Contrato do Investidor
            </button>

            {contract.signedAt && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-xs text-[#787774] hover:text-[#37352F] dark:hover:text-[#E6E6E4] cursor-pointer"
              >
                Cancelar edição
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
