import { ArrowRight } from 'lucide-react';
import { HERO_PLATE, THEMATIC_DOSSIERS } from '../data/historicalArchive';
import type { ThematicAxis, ViewSection } from '../types/history';
import { ArchivalPlate } from './ArchivalPlate';

interface OverviewSectionProps {
  onNavigate: (view: ViewSection) => void;
  onOpenDossier: (axis: ThematicAxis) => void;
}

export function OverviewSection({ onNavigate, onOpenDossier }: OverviewSectionProps) {
  return (
    <div className="space-y-16">
      <section className="grid grid-cols-1 items-stretch gap-10 border-b border-[#D6CEBE] pb-14 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534E]">
              Archivio Comparato · 1850–1900 · Regno Unito e Spagna
            </p>
            <h1 className="mt-4 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1917] sm:text-5xl">
              Due imperi a specchio nel secondo Ottocento
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#57534E]">
              Mentre il Regno Unito consolida il primato industriale, allarga il suffragio con i
              Reform Acts e governa un impero globale, la Spagna affronta la caduta di Isabella II,
              il Sessennio Democratico, la Restaurazione del turno pacífico e la crisi coloniale
              del 1898. Un atlante comparativo per leggere in parallelo politica, economia, cultura e
              società.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('cronologia')}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#292524] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <span>Esplora la cronologia</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('confronto')}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#D6CEBE] bg-[#F4EFE6] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <span>Dossier tematici</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <ArchivalPlate
            src={HERO_PLATE.src}
            alt={HERO_PLATE.alt}
            caption={HERO_PLATE.caption}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>
      </section>

      <section aria-labelledby="quadro-comparativo-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6CEBE] pb-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Sintesi Storiografica
            </p>
            <h2
              id="quadro-comparativo-heading"
              className="mt-1 font-editorial text-3xl font-semibold text-[#1C1917]"
            >
              Due traiettorie a confronto (1850–1900)
            </h2>
          </div>
          <p className="text-sm text-[#57534E]">
            Inquadramento sintetico per la preparazione liceale e universitaria
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
          <article className="border border-[#D6CEBE] bg-[#F4EFE6]/50 p-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#D6CEBE] pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E3A8A]">
                Regno Unito · Età Vittoriana Matura
              </span>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">1850–1900</span>
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1C1917]">
              Egemonia industriale, riformismo graduale e apogeo imperiale
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#292524]">
              Forte di una stabilità parlamentare ininterrotta, il Regno Unito integra i ceti
              lavoratori attraverso i Reform Acts (1867 e 1884), l’istruzione pubblica (1870) e il
              riconoscimento legale delle Trade Unions (1871). Pur sfidato a fine secolo da Germania
              e Stati Uniti, mantiene la centralità finanziaria della City e amplia l’Impero in
              India e Africa, restando però diviso sulla questione irlandese dell’Home Rule.
            </p>
          </article>

          <article className="border border-[#D6CEBE] bg-[#F4EFE6]/50 p-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#D6CEBE] pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3412]">
                Spagna · Dal Sessennio al Desastre
              </span>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">1850–1900</span>
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1C1917]">
              Instabilità costituzionale, sviluppo duale e crisi del ’98
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#292524]">
              Dopo le crisi del regno di Isabella II e il tentativo democratico aperto da La
              Gloriosa (1868–1874), la Restaurazione borbonica di Cánovas del Castillo garantisce la
              pace civile tramite il turno pacífico e il caciquismo. L’economia resta prevalentemente
              agraria eccetto i poli industriali di Catalogna e Paesi Baschi; la sconfitta del 1898
              contro gli Stati Uniti apre il ripensamento della Generación del ’98.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="dossier-index-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6CEBE] pb-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
              Indice dei Percorsi
            </p>
            <h2
              id="dossier-index-heading"
              className="mt-1 font-editorial text-3xl font-semibold text-[#1C1917]"
            >
              Quattro assi d’indagine comparativa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fonti')}
            className="cursor-pointer text-sm font-medium text-[#1C1917] underline decoration-[#D6CEBE] underline-offset-4 hover:decoration-[#1C1917] self-start md:self-auto"
          >
            Consulta fonti primarie e grafici statistici
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {THEMATIC_DOSSIERS.map((dossier) => (
            <button
              key={dossier.id}
              type="button"
              onClick={() => onOpenDossier(dossier.id)}
              className="group flex cursor-pointer flex-col justify-between border border-[#D6CEBE] bg-[#FBF9F5] p-6 text-left transition-colors duration-150 hover:bg-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
                  {dossier.indexLabel}
                </p>
                <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1C1917]">
                  {dossier.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{dossier.subtitle}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-[#EBE6DF] pt-4 text-xs font-medium text-[#1C1917]">
                <span>Apri il dossier</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
