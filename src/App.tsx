import { useEffect, useState } from 'react';
import { DossiersSection } from './components/DossiersSection';
import { OverviewSection } from './components/OverviewSection';
import { QuizSection } from './components/QuizSection';
import { SourcesAndDataSection } from './components/SourcesAndDataSection';
import { StudyNotesDrawer } from './components/StudyNotesDrawer';
import { TimelineSection } from './components/TimelineSection';
import { TopBar } from './components/TopBar';
import type { StudyNotesState, ThematicAxis, ViewSection } from './types/history';

const STORAGE_KEY = 'atlante_uk_spagna_1850_1900_v1';

const DEFAULT_STUDY_STATE: StudyNotesState = {
  savedEventIds: [],
  savedSourceIds: [],
  personalNotes: '',
  quizAnswers: {},
};

function loadStudyState(): StudyNotesState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyNotesState>;
    return {
      savedEventIds: Array.isArray(parsed.savedEventIds) ? parsed.savedEventIds : [],
      savedSourceIds: Array.isArray(parsed.savedSourceIds) ? parsed.savedSourceIds : [],
      personalNotes: typeof parsed.personalNotes === 'string' ? parsed.personalNotes : '',
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
    };
  } catch {
    return DEFAULT_STUDY_STATE;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewSection>('panoramica');
  const [activeDossierAxis, setActiveDossierAxis] = useState<ThematicAxis>('politica');
  const [studyState, setStudyState] = useState<StudyNotesState>(loadStudyState);
  const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(studyState));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [studyState]);

  const handleSelectView = (view: ViewSection) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDossier = (axis: ThematicAxis) => {
    setActiveDossierAxis(axis);
    setActiveView('confronto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSavedEvent = (eventId: string) => {
    setStudyState((prev) => {
      const exists = prev.savedEventIds.includes(eventId);
      return {
        ...prev,
        savedEventIds: exists
          ? prev.savedEventIds.filter((id) => id !== eventId)
          : [...prev.savedEventIds, eventId],
      };
    });
  };

  const toggleSavedSource = (sourceId: string) => {
    setStudyState((prev) => {
      const exists = prev.savedSourceIds.includes(sourceId);
      return {
        ...prev,
        savedSourceIds: exists
          ? prev.savedSourceIds.filter((id) => id !== sourceId)
          : [...prev.savedSourceIds, sourceId],
      };
    });
  };

  const updatePersonalNotes = (personalNotes: string) => {
    setStudyState((prev) => ({ ...prev, personalNotes }));
  };

  const selectQuizAnswer = (questionId: string, optionIndex: number) => {
    setStudyState((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionIndex },
    }));
  };

  const resetQuiz = () => {
    setStudyState((prev) => ({ ...prev, quizAnswers: {} }));
  };

  const totalSavedCount =
    studyState.savedEventIds.length + studyState.savedSourceIds.length;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      <TopBar
        activeView={activeView}
        onSelectView={handleSelectView}
        savedCount={totalSavedCount}
        onOpenNotes={() => setNotesDrawerOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 py-10 sm:py-14">
        {activeView === 'panoramica' && (
          <OverviewSection
            onNavigate={handleSelectView}
            onOpenDossier={handleOpenDossier}
          />
        )}

        {activeView === 'cronologia' && (
          <TimelineSection
            savedEventIds={studyState.savedEventIds}
            onToggleSaveEvent={toggleSavedEvent}
          />
        )}

        {activeView === 'confronto' && (
          <DossiersSection
            activeAxis={activeDossierAxis}
            onSelectAxis={setActiveDossierAxis}
          />
        )}

        {activeView === 'fonti' && (
          <SourcesAndDataSection
            savedSourceIds={studyState.savedSourceIds}
            onToggleSaveSource={toggleSavedSource}
          />
        )}

        {activeView === 'verifica' && (
          <QuizSection
            quizAnswers={studyState.quizAnswers}
            onSelectAnswer={selectQuizAnswer}
            onResetQuiz={resetQuiz}
          />
        )}
      </main>

      <footer className="border-t border-[#D6CEBE] bg-[#F4EFE6]/50">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-7 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <p>
            Atlante Storico Comparativo · Seconda metà dell’Ottocento nel Regno Unito e in Spagna
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectView('panoramica')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Panoramica
            </button>
            <button
              type="button"
              onClick={() => handleSelectView('cronologia')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Cronologia
            </button>
            <button
              type="button"
              onClick={() => handleSelectView('confronto')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Dossier
            </button>
            <button
              type="button"
              onClick={() => handleSelectView('fonti')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Fonti e Dati
            </button>
            <button
              type="button"
              onClick={() => handleSelectView('verifica')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Verifica
            </button>
          </div>
        </div>
      </footer>

      <StudyNotesDrawer
        isOpen={notesDrawerOpen}
        onClose={() => setNotesDrawerOpen(false)}
        studyState={studyState}
        onUpdateNotes={updatePersonalNotes}
        onRemoveEvent={toggleSavedEvent}
        onRemoveSource={toggleSavedSource}
      />
    </div>
  );
}
