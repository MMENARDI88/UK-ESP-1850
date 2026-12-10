import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { AXIS_LABELS, QUIZ_QUESTIONS } from '../data/historicalArchive';
import type { ThematicAxis } from '../types/history';

interface QuizSectionProps {
  quizAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
}

export function QuizSection({
  quizAnswers,
  onSelectAnswer,
  onResetQuiz,
}: QuizSectionProps) {
  const [axisFilter, setAxisFilter] = useState<ThematicAxis | 'tutti'>('tutti');

  const filteredQuestions = useMemo(() => {
    if (axisFilter === 'tutti') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.axis === axisFilter);
  }, [axisFilter]);

  const totalAnswered = Object.keys(quizAnswers).length;
  const totalCorrect = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-10">
      <div className="border-b border-[#D6CEBE] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
          Autoverifica Formativa · 12 Quesiti Commentati
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
          Verifica delle conoscenze comparative
        </h1>
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#57534E]">
          Metti alla prova la comprensione dei nessi politici, economici, culturali e sociali tra
          Regno Unito e Spagna nella seconda metà dell’Ottocento. Ogni risposta include il commento
          storiografico immediato.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-6 border border-[#D6CEBE] bg-[#F4EFE6]/60 p-6 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
              Quesiti completati
            </p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1C1917]">
              {totalAnswered} / {QUIZ_QUESTIONS.length}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
              Risposte corrette
            </p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1C1917]">
              {totalCorrect} / {QUIZ_QUESTIONS.length}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1 bg-[#EBE6DF] p-1">
            {(
              [
                { id: 'tutti', label: 'Tutti (12)' },
                { id: 'politica', label: 'Politica' },
                { id: 'economia', label: 'Economia' },
                { id: 'cultura', label: 'Cultura' },
                { id: 'societa', label: 'Società' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAxisFilter(opt.id)}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  axisFilter === opt.id
                    ? 'bg-[#FBF9F5] text-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {totalAnswered > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D6CEBE] bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:border-[#1C1917] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ricomincia verifica</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {filteredQuestions.map((q, index) => {
          const userSelection = quizAnswers[q.id];
          const isAnswered = userSelection !== undefined;
          const isCorrect = userSelection === q.correctIndex;

          return (
            <article key={q.id} className="border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
                  <span className="tabular-nums">Quesito {index + 1}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{AXIS_LABELS[q.axis]}</span>
                </p>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isCorrect ? 'text-[#14532D]' : 'text-[#9A3412]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Risposta corretta</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4" />
                        <span>Risposta da rivedere</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1C1917]">
                {q.question}
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-2.5">
                {q.options.map((option, optIdx) => {
                  const chosen = userSelection === optIdx;
                  const optionIsRight = optIdx === q.correctIndex;

                  let buttonClasses =
                    'border-[#D6CEBE] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4EFE6]';
                  if (isAnswered) {
                    if (optionIsRight) {
                      buttonClasses = 'border-[#14532D] bg-[#14532D]/10 text-[#1C1917] font-medium';
                    } else if (chosen && !optionIsRight) {
                      buttonClasses = 'border-[#9A3412] bg-[#9A3412]/10 text-[#1C1917]';
                    } else {
                      buttonClasses = 'border-[#EBE6DF] bg-[#FBF9F5] text-[#57534E]';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`flex w-full cursor-pointer items-start gap-3 border px-4 py-3 text-left text-sm leading-relaxed transition-colors ${buttonClasses}`}
                    >
                      <span className="font-mono text-xs font-medium tabular-nums text-[#57534E] pt-0.5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="flex-1">{option}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-5 border-t border-[#EBE6DF] pt-4 text-sm leading-relaxed text-[#292524]">
                  <span className="font-semibold text-[#1C1917]">Spiegazione: </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
