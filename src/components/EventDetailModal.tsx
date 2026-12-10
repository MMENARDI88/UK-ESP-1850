import { useEffect } from 'react';
import { Bookmark, BookmarkCheck, X } from 'lucide-react';
import { AXIS_LABELS, GLOSSARY_ENTRIES } from '../data/historicalArchive';
import type { TimelineEvent } from '../types/history';

interface EventDetailModalProps {
  event: TimelineEvent | null;
  isSaved: boolean;
  onToggleSave: (eventId: string) => void;
  onClose: () => void;
}

export function EventDetailModal({
  event,
  isSaved,
  onToggleSave,
  onClose,
}: EventDetailModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const countryLabel = event.country === 'uk' ? 'Regno Unito' : 'Spagna';
  const countryAccentClass =
    event.country === 'uk' ? 'text-[#1E3A8A]' : 'text-[#9A3412]';
  const linkedGlossary = GLOSSARY_ENTRIES.filter((entry) =>
    event.glossaryIds.includes(entry.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-event-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D6CEBE] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              <span className="tabular-nums font-medium text-[#1C1917]">{event.year}</span>
              <span aria-hidden="true"> · </span>
              <span className={countryAccentClass}>{countryLabel}</span>
              <span aria-hidden="true"> · </span>
              <span>{AXIS_LABELS[event.axis]}</span>
            </p>
            <h2
              id="modal-event-title"
              className="mt-2 font-editorial text-3xl font-semibold leading-tight text-[#1C1917]"
            >
              {event.title}
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">{event.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#D6CEBE] text-[#1C1917] transition-colors hover:bg-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Analisi Storiografica
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#1C1917]">{event.analysis}</p>
          </div>

          <div className="border-t border-[#EBE6DF] pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Protagonisti
            </h3>
            <p className="mt-2 text-sm text-[#1C1917]">{event.protagonists.join(' · ')}</p>
          </div>

          <div className="border border-[#D6CEBE] bg-[#F4EFE6] p-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#78350F]">
              Sincronia Comparativa · Cosa accade nell’altro Paese
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#292524]">{event.parallelNote}</p>
          </div>

          {linkedGlossary.length > 0 && (
            <div className="border-t border-[#EBE6DF] pt-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
                Concetti Chiave Collegati
              </h3>
              <dl className="mt-3 space-y-3">
                {linkedGlossary.map((entry) => (
                  <div key={entry.id}>
                    <dt className="text-sm font-semibold text-[#1C1917]">{entry.term}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#57534E]">
                      {entry.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CEBE] pt-5">
          <button
            type="button"
            onClick={() => onToggleSave(event.id)}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isSaved
                ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                : 'border-[#D6CEBE] bg-[#FBF9F5] text-[#1C1917] hover:border-[#1C1917]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4" />
                <span>Salvato negli Appunti</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4" />
                <span>Salva negli Appunti</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-4 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
          >
            Chiudi scheda
          </button>
        </div>
      </div>
    </div>
  );
}
