import { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../../types/curriculum';

interface LessonQuizProps {
  topicId: string;
  questions: QuizQuestion[];
  previousScore?: { score: number; total: number };
  onCompleteQuiz: (score: number, total: number) => void;
  onMarkLessonCompleted: () => void;
  isLessonCompleted: boolean;
}

export function LessonQuiz({
  questions,
  previousScore,
  onCompleteQuiz,
  onMarkLessonCompleted,
  isLessonCompleted,
}: LessonQuizProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length;

  const correctCount = questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (question: QuizQuestion, optionIndex: number) => {
    if (selectedAnswers[question.id] !== undefined) return;
    const next = { ...selectedAnswers, [question.id]: optionIndex };
    setSelectedAnswers(next);

    if (Object.keys(next).length === questions.length) {
      const score = questions.reduce(
        (acc, q) => acc + (next[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onCompleteQuiz(score, questions.length);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
  };

  return (
    <section
      aria-labelledby="quiz-heading"
      className="rounded-xl border border-[#E8E8E4] dark:border-[#2F2F2F] bg-[#FAFAFA] dark:bg-[#202020] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#E7F3F8] dark:bg-[#1C2C38] text-[#1D6FB8] dark:text-[#73B7F0] flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </span>
          <div>
            <h3
              id="quiz-heading"
              className="text-base font-bold text-[#2E2C27] dark:text-[#F1F1EF]"
            >
              Mini-Quiz de Fixação
            </h3>
            <p className="text-xs text-[#787774] dark:text-[#9A9A95]">
              Teste seu entendimento na prática ({questions.length} questões com feedback imediato)
            </p>
          </div>
        </div>

        {previousScore && answeredCount === 0 && (
          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#EDF3EC] dark:bg-[#1C2C22] text-[#286F40] dark:text-[#6EC58B]">
            Último resultado: {previousScore.score}/{previousScore.total}
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-lg border border-[#EAEAE6] dark:border-[#2E2E2E] bg-white dark:bg-[#1B1B1B] p-4 sm:p-5"
            >
              <p className="text-[14.5px] font-semibold text-[#2E2C27] dark:text-[#EFEFED] leading-snug mb-3.5">
                <span className="font-mono text-xs text-[#8A8882] mr-2">
                  0{qIdx + 1}.
                </span>
                {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isPickedOption = picked === optIdx;
                  const isRightOption = q.correctIndex === optIdx;

                  let btnStyle =
                    'border-[#E7E7E3] dark:border-[#303030] bg-white dark:bg-[#222222] hover:bg-[#F7F7F5] dark:hover:bg-[#2A2A2A] text-[#37352F] dark:text-[#DCDCD8]';

                  if (isAnswered) {
                    if (isRightOption) {
                      btnStyle =
                        'border-[#8AC49D] dark:border-[#3D7A53] bg-[#EDF6EE] dark:bg-[#1B2D21] text-[#1E5631] dark:text-[#8CD9A5] font-medium';
                    } else if (isPickedOption && !isRightOption) {
                      btnStyle =
                        'border-[#E29A96] dark:border-[#7A3B37] bg-[#FDF0F0] dark:bg-[#321E1F] text-[#9E352F] dark:text-[#F09A95]';
                    } else {
                      btnStyle =
                        'border-[#EFEFED] dark:border-[#282828] bg-[#FAFAFA] dark:bg-[#1D1D1D] text-[#9B9A97] dark:text-[#72726E] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(q, optIdx)}
                      className={`w-full flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-left text-[13.5px] leading-relaxed transition-colors ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span className="font-mono text-xs mt-0.5 shrink-0 opacity-75">
                        {String.fromCharCode(65 + optIdx)})
                      </span>
                      <span className="flex-1">{opt}</span>
                      {isAnswered && isRightOption && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2B7344] dark:text-[#6EC58B]" />
                      )}
                      {isAnswered && isPickedOption && !isRightOption && (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B8403A] dark:text-[#EE8D88]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3.5 p-3.5 rounded-lg text-[13px] leading-relaxed border ${
                    isCorrect
                      ? 'bg-[#F3F8F2] dark:bg-[#19261D] border-[#D6E8D4] dark:border-[#2B4333] text-[#285B39] dark:text-[#A3DDB4]'
                      : 'bg-[#FEF6F6] dark:bg-[#2C1C1D] border-[#F2D2D4] dark:border-[#4B2C2E] text-[#8E3530] dark:text-[#F0ABA7]'
                  }`}
                >
                  <strong className="font-semibold">
                    {isCorrect ? 'Correto! ' : 'Quase lá — entenda o porquê: '}
                  </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Bar once all questions answered */}
      {allAnswered && (
        <div className="mt-5 pt-4 border-t border-[#E6E6E2] dark:border-[#303030] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#2E2C27] dark:text-[#F1F1EF]">
              Você acertou {correctCount} de {questions.length} questões!
            </p>
            <p className="text-xs text-[#787774] dark:text-[#9A9A95] mt-0.5">
              {correctCount === questions.length
                ? 'Excelente domínio do tema — você está pronto para avançar na trilha.'
                : 'Revise os feedbacks acima ou refaça o quiz para consolidar os conceitos.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E5E1] dark:border-[#343434] text-[#57554F] dark:text-[#C5C5C1] hover:bg-white dark:hover:bg-[#2A2A2A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Refazer
            </button>

            {!isLessonCompleted && (
              <button
                type="button"
                onClick={onMarkLessonCompleted}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#2B7344] hover:bg-[#235F38] dark:bg-[#49A369] dark:hover:bg-[#58B97B] text-white dark:text-[#101A13] transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Marcar aula como concluída
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
