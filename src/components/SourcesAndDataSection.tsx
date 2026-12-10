import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Search } from 'lucide-react';
import {
  AXIS_LABELS,
  GLOSSARY_ENTRIES,
  HISTORICAL_INDICATORS,
  PRIMARY_SOURCES,
} from '../data/historicalArchive';
import type { CountryId } from '../types/history';

interface SourcesAndDataSectionProps {
  savedSourceIds: string[];
  onToggleSaveSource: (sourceId: string) => void;
}

export function SourcesAndDataSection({
  savedSourceIds,
  onToggleSaveSource,
}: SourcesAndDataSectionProps) {
  const [selectedIndicatorId, setSelectedIndicatorId] = useState(HISTORICAL_INDICATORS[0].id);
  const [selectedYear, setSelectedYear] = useState<number>(1880);
  const [sourceCountryFilter, setSourceCountryFilter] = useState<'tutti' | CountryId>('tutti');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const activeIndicator =
    HISTORICAL_INDICATORS.find((item) => item.id === selectedIndicatorId) ??
    HISTORICAL_INDICATORS[0];

  const maxValue = useMemo(() => {
    const rawMax = Math.max(
      ...activeIndicator.points.flatMap((p) => [p.uk, p.spagna])
    );
    if (activeIndicator.unit === '%') return 100;
    return Math.ceil((rawMax * 1.12) / 10) * 10;
  }, [activeIndicator]);

  const activePoint =
    activeIndicator.points.find((p) => p.year === selectedYear) ??
    activeIndicator.points[activeIndicator.points.length - 1];

  const filteredSources = useMemo(() => {
    if (sourceCountryFilter === 'tutti') return PRIMARY_SOURCES;
    return PRIMARY_SOURCES.filter((s) => s.country === sourceCountryFilter);
  }, [sourceCountryFilter]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (entry) =>
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  // SVG coordinate space
  const svgW = 680;
  const svgH = 290;
  const padL = 62;
  const padR = 28;
  const padT = 22;
  const padB = 40;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getX = (index: number) =>
    padL + (index / (activeIndicator.points.length - 1)) * plotW;
  const getY = (val: number) => padT + plotH - (val / maxValue) * plotH;

  const ukPath = activeIndicator.points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(p.uk)}`)
    .join(' ');
  const spainPath = activeIndicator.points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(p.spagna)}`)
    .join(' ');

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(maxValue * ratio));

  const formatMetric = (val: number) => {
    if (activeIndicator.unit === '%') return `${val}%`;
    if (activeIndicator.unit === 'km') return `${val.toLocaleString('it-IT')} km`;
    return `${val}`;
  };

  return (
    <div className="space-y-16">
      <div className="border-b border-[#D6CEBE] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
          Laboratorio Documentario e Quantitativo
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
          Fonti primarie, indicatori storici e glossario
        </h1>
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#57534E]">
          Esamina l’evoluzione numerica del divario infrastrutturale ed educativo tra Regno Unito e
          Spagna, leggi i documenti originali commentati e consulta il lessico storiografico.
        </p>
      </div>

      {/* Interactive SVG Historical Metrics */}
      <section aria-labelledby="metrics-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Serie Storiche Comparate · 1850–1900
            </p>
            <h2 id="metrics-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#1C1917]">
              Indicatori quantitativi del secondo Ottocento
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {HISTORICAL_INDICATORS.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndicatorId(ind.id)}
                className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  ind.id === activeIndicator.id
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                    : 'border-[#D6CEBE] bg-[#F4EFE6]/60 text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                }`}
              >
                {ind.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border border-[#D6CEBE] bg-[#FBF9F5] p-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm leading-relaxed text-[#292524]">
                {activeIndicator.description}
              </p>
              <div className="flex items-center gap-5 text-xs font-medium">
                <span className="inline-flex items-center gap-2 text-[#1E3A8A]">
                  <span className="inline-block h-0.5 w-5 bg-[#1E3A8A]" aria-hidden="true" />
                  Regno Unito
                </span>
                <span className="inline-flex items-center gap-2 text-[#9A3412]">
                  <span className="inline-block h-0.5 w-5 bg-[#9A3412]" aria-hidden="true" />
                  Spagna
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                role="img"
                aria-label={`Grafico comparativo: ${activeIndicator.title}`}
                className="h-auto w-full min-w-[480px]"
              >
                {yTicks.map((tick) => {
                  const y = getY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke="#EBE6DF"
                        strokeWidth={1}
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#57534E] font-mono text-[11px]"
                      >
                        {tick.toLocaleString('it-IT')}
                      </text>
                    </g>
                  );
                })}

                <path
                  d={ukPath}
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={spainPath}
                  fill="none"
                  stroke="#9A3412"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {activeIndicator.points.map((point, idx) => {
                  const x = getX(idx);
                  const yUk = getY(point.uk);
                  const yEs = getY(point.spagna);
                  const isSelected = point.year === selectedYear;

                  return (
                    <g
                      key={point.year}
                      onClick={() => setSelectedYear(point.year)}
                      onMouseEnter={() => setSelectedYear(point.year)}
                      className="cursor-pointer"
                    >
                      <line
                        x1={x}
                        y1={padT}
                        x2={x}
                        y2={svgH - padB}
                        stroke={isSelected ? '#78350F' : 'transparent'}
                        strokeDasharray="3 3"
                        strokeWidth={1}
                      />
                      <rect
                        x={x - 24}
                        y={padT}
                        width={48}
                        height={plotH + padB}
                        fill="transparent"
                      />
                      <circle
                        cx={x}
                        cy={yUk}
                        r={isSelected ? 5.5 : 4}
                        fill="#FBF9F5"
                        stroke="#1E3A8A"
                        strokeWidth={2.5}
                      />
                      <circle
                        cx={x}
                        cy={yEs}
                        r={isSelected ? 5.5 : 4}
                        fill="#FBF9F5"
                        stroke="#9A3412"
                        strokeWidth={2.5}
                      />
                      <text
                        x={x}
                        y={svgH - 14}
                        textAnchor="middle"
                        className={`font-mono text-[12px] ${
                          isSelected ? 'fill-[#1C1917] font-medium' : 'fill-[#57534E]'
                        }`}
                      >
                        {point.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-3 text-xs text-[#57534E]">{activeIndicator.methodologyNote}</p>
          </div>

          <div className="flex flex-col justify-between border-t border-[#EBE6DF] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#78350F]">
                Lettura Decennale · {activePoint.year}
              </p>
              <div className="mt-4 space-y-4">
                <div className="border-b border-[#EBE6DF] pb-3">
                  <span className="text-xs font-medium text-[#1E3A8A]">Regno Unito</span>
                  <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1C1917]">
                    {formatMetric(activePoint.uk)}
                  </p>
                </div>
                <div className="border-b border-[#EBE6DF] pb-3">
                  <span className="text-xs font-medium text-[#9A3412]">Spagna</span>
                  <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1C1917]">
                    {formatMetric(activePoint.spagna)}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-[#57534E]">Scarto comparativo</span>
                  <p className="mt-1 font-mono text-sm tabular-nums text-[#1C1917]">
                    {activePoint.spagna > 0
                      ? `UK ${(activePoint.uk / activePoint.spagna).toFixed(1)}× rispetto alla Spagna`
                      : 'Dato spagnolo iniziale trascurabile'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                Seleziona anno sul grafico
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {activeIndicator.points.map((pt) => (
                  <button
                    key={pt.year}
                    type="button"
                    onClick={() => setSelectedYear(pt.year)}
                    className={`cursor-pointer border py-1.5 font-mono text-xs tabular-nums transition-colors ${
                      pt.year === selectedYear
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                        : 'border-[#D6CEBE] bg-[#F4EFE6]/60 text-[#57534E] hover:border-[#1C1917]'
                    }`}
                  >
                    {pt.year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Sources */}
      <section aria-labelledby="sources-heading" className="border-t border-[#D6CEBE] pt-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Documenti d’Epoca Annotati
            </p>
            <h2 id="sources-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#1C1917]">
              Antologia di fonti primarie
            </h2>
          </div>

          <div className="flex items-center gap-1 bg-[#EBE6DF] p-1 self-start md:self-auto">
            {(
              [
                { id: 'tutti', label: 'Tutte (6)' },
                { id: 'uk', label: 'Regno Unito (3)' },
                { id: 'spagna', label: 'Spagna (3)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSourceCountryFilter(opt.id)}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  sourceCountryFilter === opt.id
                    ? 'bg-[#FBF9F5] text-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredSources.map((source) => {
            const isSaved = savedSourceIds.includes(source.id);
            const isUk = source.country === 'uk';

            return (
              <article
                key={source.id}
                className="flex flex-col justify-between border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
                      <span className={isUk ? 'text-[#1E3A8A]' : 'text-[#9A3412]'}>
                        {isUk ? 'Regno Unito' : 'Spagna'}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{source.year}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{AXIS_LABELS[source.axis]}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggleSaveSource(source.id)}
                      aria-label={
                        isSaved ? 'Rimuovi fonte dagli appunti' : 'Salva fonte negli appunti'
                      }
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#57534E] hover:text-[#1C1917]"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-4 w-4 text-[#1C1917]" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917]">
                    {source.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#57534E]">
                    {source.author} · {source.archiveRef}
                  </p>

                  <blockquote className="mt-5 border-t border-b border-[#D6CEBE] py-4 font-editorial text-lg italic leading-relaxed text-[#1C1917]">
                    {source.excerpt}
                  </blockquote>

                  <p className="mt-4 text-sm leading-relaxed text-[#292524]">
                    {source.contextNote}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#EBE6DF] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#78350F]">
                    Domande guida per l’analisi del documento
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#57534E]">
                    {source.guidingQuestions.map((q, idx) => (
                      <li key={idx}>
                        <span className="font-mono text-xs text-[#1C1917]">{idx + 1}. </span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Glossary */}
      <section aria-labelledby="glossary-heading" className="border-t border-[#D6CEBE] pt-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Lessico Storico
            </p>
            <h2 id="glossary-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#1C1917]">
              Glossario dei concetti essenziali
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#57534E]"
            />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Filtra un termine..."
              aria-label="Filtra termini del glossario"
              className="w-full border border-[#D6CEBE] bg-[#FBF9F5] py-2 pr-4 pl-9 text-sm text-[#1C1917] placeholder:text-[#57534E] focus:border-[#1C1917] focus:outline-none"
            />
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-[#EBE6DF] pt-6 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <div key={entry.id} className="border-b border-[#EBE6DF] pb-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-editorial text-xl font-semibold text-[#1C1917]">
                  {entry.term}
                </dt>
                <span
                  className={`font-mono text-xs shrink-0 ${
                    entry.country === 'uk' ? 'text-[#1E3A8A]' : 'text-[#9A3412]'
                  }`}
                >
                  {entry.country === 'uk' ? 'Regno Unito' : 'Spagna'} · {entry.period}
                </span>
              </div>
              <dd className="mt-2 text-sm leading-relaxed text-[#292524]">
                {entry.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
