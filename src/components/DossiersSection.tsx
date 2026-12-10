import { THEMATIC_DOSSIERS } from '../data/historicalArchive';
import type { ThematicAxis } from '../types/history';
import { ArchivalPlate } from './ArchivalPlate';

interface DossiersSectionProps {
  activeAxis: ThematicAxis;
  onSelectAxis: (axis: ThematicAxis) => void;
}

export function DossiersSection({
  activeAxis,
  onSelectAxis,
}: DossiersSectionProps) {
  const dossier =
    THEMATIC_DOSSIERS.find((item) => item.id === activeAxis) ?? THEMATIC_DOSSIERS[0];

  return (
    <div className="space-y-10">
      <div className="border-b border-[#D6CEBE] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
          Dossier Comparativi · Analisi Tematica
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
          Confronto per grandi assi tematici
        </h1>

        <div
          role="tablist"
          aria-label="Seleziona dossier tematico"
          className="mt-6 flex flex-wrap gap-2"
        >
          {THEMATIC_DOSSIERS.map((item) => {
            const selected = item.id === dossier.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onSelectAxis(item.id)}
                className={`cursor-pointer border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                    : 'border-[#D6CEBE] bg-[#F4EFE6]/60 text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                }`}
              >
                {item.indexLabel}
              </button>
            );
          })}
        </div>
      </div>

      <article className="space-y-12">
        <header className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#78350F]">
              {dossier.indexLabel}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
              {dossier.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">{dossier.subtitle}</p>

            <div className="mt-6 border-t border-b border-[#D6CEBE] py-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
                Tesi Comparativa Centrale
              </p>
              <p className="drop-cap mt-3 text-[15px] leading-[1.75] text-[#1C1917]">
                {dossier.centralThesis}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ArchivalPlate
              src={dossier.plateImage}
              alt={dossier.title}
              caption={dossier.plateCaption}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </header>

        <section className="grid grid-cols-1 gap-10 border-t border-[#D6CEBE] pt-10 lg:grid-cols-2">
          <div className="max-w-[66ch]">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E3A8A]">
              Regno Unito · Analisi
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917]">
              {dossier.ukNarrative.heading}
            </h3>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-[#292524]">
              {dossier.ukNarrative.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="max-w-[66ch]">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3412]">
              Spagna · Analisi
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917]">
              {dossier.spagnaNarrative.heading}
            </h3>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-[#292524]">
              {dossier.spagnaNarrative.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="matrix-heading" className="border-t border-[#D6CEBE] pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
            Tavola Sinottica
          </p>
          <h3 id="matrix-heading" className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
            Confronto strutturale punto per punto
          </h3>

          <div className="mt-5 overflow-x-auto border border-[#D6CEBE] bg-[#FBF9F5]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D6CEBE] bg-[#F4EFE6]">
                  <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                    Dimensione
                  </th>
                  <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#1E3A8A]">
                    Regno Unito
                  </th>
                  <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#9A3412]">
                    Spagna
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBE6DF]">
                {dossier.comparisonMatrix.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-5 py-4 align-top font-semibold text-[#1C1917]">
                      {row.dimension}
                    </td>
                    <td className="px-5 py-4 align-top leading-relaxed text-[#292524]">
                      {row.uk}
                    </td>
                    <td className="px-5 py-4 align-top leading-relaxed text-[#292524]">
                      {row.spagna}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="figures-heading" className="border-t border-[#D6CEBE] pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
            Repertorio Biografico
          </p>
          <h3 id="figures-heading" className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
            Protagonisti e figure emblematiche
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {dossier.keyFigures.map((fig) => (
              <div
                key={fig.name}
                className="border border-[#D6CEBE] bg-[#FBF9F5] p-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.12em] ${
                      fig.country === 'uk' ? 'text-[#1E3A8A]' : 'text-[#9A3412]'
                    }`}
                  >
                    {fig.country === 'uk' ? 'Regno Unito' : 'Spagna'}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#57534E]">{fig.years}</span>
                </div>
                <h4 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917]">
                  {fig.name}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[#57534E]">{fig.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#292524]">
                  {fig.contribution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <aside className="border border-[#D6CEBE] bg-[#F4EFE6] p-6 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#78350F]">
            Nota per il Ripasso e l’Esame
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-[#1C1917]">
            {dossier.studyTakeaway}
          </p>
        </aside>
      </article>
    </div>
  );
}
