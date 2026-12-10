import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, RotateCcw, Search, X } from 'lucide-react';
import { AXIS_LABELS, TIMELINE_EVENTS } from '../data/historicalArchive';
import type { DecadeFilter, ThematicAxis, TimelineEvent } from '../types/history';
import { EventDetailModal } from './EventDetailModal';

interface TimelineSectionProps {
  savedEventIds: string[];
  onToggleSaveEvent: (eventId: string) => void;
}

const DECADE_OPTIONS: { id: DecadeFilter; label: string }[] = [
  { id: 'tutti', label: '1850–1900' },
  { id: '1850-1869', label: '1850–1869' },
  { id: '1870-1889', label: '1870–1889' },
  { id: '1890-1900', label: '1890–1900' },
];

const AXIS_OPTIONS: { id: ThematicAxis | 'tutti'; label: string }[] = [
  { id: 'tutti', label: 'Tutti gli ambiti' },
  { id: 'politica', label: 'Politica' },
  { id: 'economia', label: 'Economia' },
  { id: 'cultura', label: 'Cultura' },
  { id: 'societa', label: 'Società' },
];

export function TimelineSection({
  savedEventIds,
  onToggleSaveEvent,
}: TimelineSectionProps) {
  const [decadeFilter, setDecadeFilter] = useState<DecadeFilter>('tutti');
  const [axisFilter, setAxisFilter] = useState<ThematicAxis | 'tutti'>('tutti');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileCountry, setMobileCountry] = useState<'entrambi' | 'uk' | 'spagna'>('entrambi');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TIMELINE_EVENTS.filter((item) => {
      if (decadeFilter !== 'tutti' && item.decadeBucket !== decadeFilter) return false;
      if (axisFilter !== 'tutti' && item.axis !== axisFilter) return false;
      if (q) {
        const haystack =
          `${item.year} ${item.title} ${item.subtitle} ${item.summary} ${item.protagonists.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.year - b.year);
  }, [decadeFilter, axisFilter, searchQuery]);

  const ukEvents = useMemo(
    () => filteredEvents.filter((e) => e.country === 'uk'),
    [filteredEvents]
  );
  const spainEvents = useMemo(
    () => filteredEvents.filter((e) => e.country === 'spagna'),
    [filteredEvents]
  );

  const resetFilters = () => {
    setDecadeFilter('tutti');
    setAxisFilter('tutti');
    setSearchQuery('');
  };

  const renderEventCard = (event: TimelineEvent) => {
    const isSaved = savedEventIds.includes(event.id);
    const isUk = event.country === 'uk';

    return (
      <article
        key={event.id}
        className="border border-[#D6CEBE] bg-[#FBF9F5] p-6 transition-colors duration-150 hover:bg-[#F4EFE6]/70"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-mono font-medium tabular-nums text-[#1C1917]">
              {event.year}
            </span>
            <span aria-hidden="true">·</span>
            <span className={isUk ? 'font-medium text-[#1E3A8A]' : 'font-medium text-[#9A3412]'}>
              {isUk ? 'Regno Unito' : 'Spagna'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{AXIS_LABELS[event.axis]}</span>
          </div>

          <button
            type="button"
            onClick={() => onToggleSaveEvent(event.id)}
            aria-label={isSaved ? 'Rimuovi dagli appunti' : 'Salva negli appunti'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#57534E] transition-colors hover:text-[#1C1917]"
          >
            {isSaved ? (
              <BookmarkCheck className="h-4 w-4 text-[#1C1917]" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </button>
        </div>

        <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1C1917]">
          {event.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#57534E]">{event.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#292524]">{event.summary}</p>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#EBE6DF] pt-3">
          <span className="truncate text-xs text-[#57534E]">
            {event.protagonists.slice(0, 2).join(', ')}
          </span>
          <button
            type="button"
            onClick={() => setSelectedEvent(event)}
            className="cursor-pointer text-xs font-medium text-[#1C1917] underline decoration-[#D6CEBE] underline-offset-4 hover:decoration-[#1C1917] whitespace-nowrap shrink-0"
          >
            Approfondisci scheda
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D6CEBE] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
          Cronologia Sincronizzata · 1850–1900
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
          Linea del tempo comparativa
        </h1>
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#57534E]">
          Confronta gli snodi politici, economici, culturali e sociali dei due Paesi decennio per
          decennio. Seleziona qualsiasi evento per leggere l’analisi completa e il raffronto
          sincronico con l’altro Paese.
        </p>
      </div>

      <div className="flex flex-col gap-4 border border-[#D6CEBE] bg-[#F4EFE6]/60 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filtra per periodo"
            className="flex flex-wrap items-center gap-1 bg-[#EBE6DF] p-1"
          >
            {DECADE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDecadeFilter(opt.id)}
                className={`cursor-pointer px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  decadeFilter === opt.id
                    ? 'bg-[#FBF9F5] font-medium text-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filtra per ambito tematico"
            className="flex flex-wrap items-center gap-1 bg-[#EBE6DF] p-1"
          >
            {AXIS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAxisFilter(opt.id)}
                className={`cursor-pointer px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  axisFilter === opt.id
                    ? 'bg-[#FBF9F5] font-medium text-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#57534E]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cerca evento, anno o autore..."
            aria-label="Cerca nella cronologia"
            className="w-full border border-[#D6CEBE] bg-[#FBF9F5] py-2 pr-9 pl-9 text-sm text-[#1C1917] placeholder:text-[#57534E] focus:border-[#1C1917] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Cancella ricerca"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#57534E] hover:text-[#1C1917]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 lg:hidden">
        <span className="text-xs font-medium text-[#57534E]">Visualizza Paese:</span>
        <div className="flex items-center gap-1 bg-[#EBE6DF] p-1">
          {(
            [
              { id: 'entrambi', label: 'Entrambi' },
              { id: 'uk', label: 'Regno Unito' },
              { id: 'spagna', label: 'Spagna' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMobileCountry(opt.id)}
              className={`cursor-pointer px-3 py-1.5 text-xs whitespace-nowrap shrink-0 ${
                mobileCountry === opt.id
                  ? 'bg-[#FBF9F5] font-medium text-[#1C1917]'
                  : 'text-[#57534E]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="border border-[#D6CEBE] bg-[#F4EFE6]/50 p-12 text-center">
          <p className="font-editorial text-2xl font-semibold text-[#1C1917]">
            Nessun evento trovato per i filtri selezionati
          </p>
          <p className="mt-2 text-sm text-[#57534E]">
            Prova ad ampliare il periodo cronologico o a rimuovere la parola cercata.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#292524]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ripristina tutti i filtri</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {(mobileCountry === 'entrambi' || mobileCountry === 'uk') && (
            <section aria-label="Eventi nel Regno Unito" className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#1E3A8A]/40 pb-3">
                <h2 className="font-editorial text-2xl font-semibold text-[#1E3A8A]">
                  Regno Unito
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#57534E]">
                  {ukEvents.length} {ukEvents.length === 1 ? 'scheda' : 'schede'}
                </span>
              </div>
              {ukEvents.length > 0 ? (
                <div className="space-y-4">{ukEvents.map(renderEventCard)}</div>
              ) : (
                <p className="border border-[#EBE6DF] p-6 text-sm text-[#57534E]">
                  Nessun evento britannico in questo filtro.
                </p>
              )}
            </section>
          )}

          {(mobileCountry === 'entrambi' || mobileCountry === 'spagna') && (
            <section aria-label="Eventi in Spagna" className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#9A3412]/40 pb-3">
                <h2 className="font-editorial text-2xl font-semibold text-[#9A3412]">
                  Spagna
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#57534E]">
                  {spainEvents.length} {spainEvents.length === 1 ? 'scheda' : 'schede'}
                </span>
              </div>
              {spainEvents.length > 0 ? (
                <div className="space-y-4">{spainEvents.map(renderEventCard)}</div>
              ) : (
                <p className="border border-[#EBE6DF] p-6 text-sm text-[#57534E]">
                  Nessun evento spagnolo in questo filtro.
                </p>
              )}
            </section>
          )}
        </div>
      )}

      <EventDetailModal
        event={selectedEvent}
        isSaved={selectedEvent ? savedEventIds.includes(selectedEvent.id) : false}
        onToggleSave={onToggleSaveEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
