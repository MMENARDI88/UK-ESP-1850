import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ViewSection } from '../types/history';

interface TopBarProps {
  activeView: ViewSection;
  onSelectView: (view: ViewSection) => void;
  savedCount: number;
  onOpenNotes: () => void;
}

const NAV_ITEMS: { id: ViewSection; label: string }[] = [
  { id: 'cronologia', label: 'Cronologia' },
  { id: 'confronto', label: 'Confronto Tematico' },
  { id: 'fonti', label: 'Fonti e Dati' },
  { id: 'verifica', label: 'Verifica' },
];

export function TopBar({
  activeView,
  onSelectView,
  savedCount,
  onOpenNotes,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: ViewSection) => {
    onSelectView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={() => handleNavClick('panoramica')}
          className="font-editorial cursor-pointer text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Atlante 1850–1900
        </button>

        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer border-b py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'border-[#1C1917] text-[#1C1917]'
                    : 'border-transparent hover:border-[#D6CEBE] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenNotes}
            className="cursor-pointer border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#292524] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Appunti di Studio{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D6CEBE] text-[#1C1917] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigazione mobile"
          className="border-t border-[#D6CEBE] bg-[#F4EFE6] px-6 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('panoramica')}
              className={`py-2.5 text-left text-sm font-medium ${
                activeView === 'panoramica' ? 'text-[#1C1917]' : 'text-[#57534E]'
              }`}
            >
              Panoramica
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-2.5 text-left text-sm font-medium ${
                  activeView === item.id ? 'text-[#1C1917]' : 'text-[#57534E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
