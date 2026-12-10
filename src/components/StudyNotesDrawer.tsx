import { useEffect } from 'react';
import { Download, Trash2, X } from 'lucide-react';
import { PRIMARY_SOURCES, QUIZ_QUESTIONS, TIMELINE_EVENTS } from '../data/historicalArchive';
import type { StudyNotesState } from '../types/history';

interface StudyNotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  studyState: StudyNotesState;
  onUpdateNotes: (notes: string) => void;
  onRemoveEvent: (eventId: string) => void;
  onRemoveSource: (sourceId: string) => void;
}

export function StudyNotesDrawer({
  isOpen,
  onClose,
  studyState,
  onUpdateNotes,
  onRemoveEvent,
  onRemoveSource,
}: StudyNotesDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedEvents = TIMELINE_EVENTS.filter((e) =>
    studyState.savedEventIds.includes(e.id)
  );
  const savedSources = PRIMARY_SOURCES.filter((s) =>
    studyState.savedSourceIds.includes(s.id)
  );
  const quizCorrect = QUIZ_QUESTIONS.filter(
    (q) => studyState.quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAnswered = Object.keys(studyState.quizAnswers).length;

  const handleExportTxt = () => {
    const lines: string[] = [
      'ATLANTE STORICO COMPARATIVO (1850–1900) — REGNO UNITO E SPAGNA',
      'Appunti personali di studio',
      '==============================================================',
      '',
    ];

    if (savedEvents.length > 0) {
      lines.push('EVENTI CRONOLOGICI SALVATI:');
      for (const ev of savedEvents) {
        lines.push(`- [${ev.year}] ${ev.country === 'uk' ? 'Regno Unito' : 'Spagna'}: ${ev.title}`);
        lines.push(`  ${ev.summary}`);
      }
      lines.push('');
    }

    if (savedSources.length > 0) {
      lines.push('FONTI PRIMARIE SALVATE:');
      for (const src of savedSources) {
        lines.push(`- (${src.year}) ${src.title} — ${src.author}`);
        lines.push(`  ${src.excerpt}`);
      }
      lines.push('');
    }

    lines.push('APPUNTI PERSONALI:');
    lines.push(studyState.personalNotes.trim() || '(Nessuna nota scritta)');
    lines.push('');
    lines.push(`STATO VERIFICA: ${quizCorrect} risposte corrette su ${quizAnswered} completate (${QUIZ_QUESTIONS.length} totali).`);

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'appunti-regno-unito-spagna-800.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-notes-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/45"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col border-l border-[#D6CEBE] bg-[#FBF9F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D6CEBE] px-6 py-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Archivio Personale
            </p>
            <h2 id="drawer-notes-title" className="font-editorial text-2xl font-semibold text-[#1C1917]">
              Appunti di Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi pannello appunti"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
          <div className="border border-[#D6CEBE] bg-[#F4EFE6]/60 p-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
              Avanzamento Verifica
            </p>
            <p className="mt-1 font-mono text-sm tabular-nums text-[#1C1917]">
              {quizCorrect} corrette · {quizAnswered} su {QUIZ_QUESTIONS.length} completate
            </p>
          </div>

          <div>
            <label
              htmlFor="personal-study-notes"
              className="block font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]"
            >
              Note e collegamenti per interrogazione o tesina
            </label>
            <textarea
              id="personal-study-notes"
              rows={6}
              value={studyState.personalNotes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder="Annota confronti chiave (es. Reform Acts vs Turno pacífico, Arts & Crafts vs Modernisme)..."
              className="mt-2 w-full border border-[#D6CEBE] bg-[#FBF9F5] p-3 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#57534E] focus:border-[#1C1917] focus:outline-none"
            />
            <p className="mt-1.5 text-xs text-[#57534E]">
              Salvato automaticamente nel browser locale.
            </p>
          </div>

          <div className="border-t border-[#EBE6DF] pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Eventi cronologici salvati ({savedEvents.length})
            </h3>
            {savedEvents.length === 0 ? (
              <p className="mt-2 text-sm text-[#57534E]">
                Salva gli eventi dalla sezione Cronologia per tenerli a portata di mano nel ripasso.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {savedEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start justify-between gap-3 border border-[#EBE6DF] p-3"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#57534E]">
                        <span className="tabular-nums">{ev.year}</span> ·{' '}
                        <span className={ev.country === 'uk' ? 'text-[#1E3A8A]' : 'text-[#9A3412]'}>
                          {ev.country === 'uk' ? 'Regno Unito' : 'Spagna'}
                        </span>
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#1C1917]">{ev.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveEvent(ev.id)}
                      aria-label={`Rimuovi ${ev.title}`}
                      className="cursor-pointer p-1 text-[#57534E] hover:text-[#9A3412]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-[#EBE6DF] pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Fonti primarie salvate ({savedSources.length})
            </h3>
            {savedSources.length === 0 ? (
              <p className="mt-2 text-sm text-[#57534E]">
                Salva le fonti dalla sezione Fonti e Dati per citarle nei tuoi appunti.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {savedSources.map((src) => (
                  <li
                    key={src.id}
                    className="flex items-start justify-between gap-3 border border-[#EBE6DF] p-3"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#57534E]">
                        <span className="tabular-nums">{src.year}</span> · {src.author}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#1C1917]">{src.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSource(src.id)}
                      aria-label={`Rimuovi ${src.title}`}
                      className="cursor-pointer p-1 text-[#57534E] hover:text-[#9A3412]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#D6CEBE] bg-[#F4EFE6]/60 px-6 py-4">
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#292524]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Esporta appunti (.txt)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
          >
            Chiudi
          </button>
        </div>
      </aside>
    </div>
  );
}
