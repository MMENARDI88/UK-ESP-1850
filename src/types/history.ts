export type CountryId = 'uk' | 'spagna';

export type ThematicAxis = 'politica' | 'economia' | 'cultura' | 'societa';

export type DecadeFilter = 'tutti' | '1850-1869' | '1870-1889' | '1890-1900';

export type ViewSection = 'panoramica' | 'cronologia' | 'confronto' | 'fonti' | 'verifica';

export interface TimelineEvent {
  id: string;
  year: number;
  decadeBucket: Exclude<DecadeFilter, 'tutti'>;
  country: CountryId;
  axis: ThematicAxis;
  title: string;
  subtitle: string;
  summary: string;
  analysis: string;
  protagonists: string[];
  parallelNote: string;
  glossaryIds: string[];
}

export interface ComparisonRow {
  dimension: string;
  uk: string;
  spagna: string;
}

export interface KeyFigure {
  name: string;
  years: string;
  country: CountryId;
  role: string;
  contribution: string;
}

export interface ThematicDossier {
  id: ThematicAxis;
  indexLabel: string;
  title: string;
  subtitle: string;
  plateImage: string;
  plateCaption: string;
  centralThesis: string;
  ukNarrative: {
    heading: string;
    paragraphs: string[];
  };
  spagnaNarrative: {
    heading: string;
    paragraphs: string[];
  };
  comparisonMatrix: ComparisonRow[];
  keyFigures: KeyFigure[];
  studyTakeaway: string;
}

export interface PrimarySource {
  id: string;
  title: string;
  author: string;
  year: number;
  country: CountryId;
  axis: ThematicAxis;
  archiveRef: string;
  excerpt: string;
  contextNote: string;
  guidingQuestions: string[];
}

export interface HistoricalMetricPoint {
  year: number;
  uk: number;
  spagna: number;
}

export interface HistoricalIndicator {
  id: string;
  title: string;
  unit: string;
  description: string;
  methodologyNote: string;
  points: HistoricalMetricPoint[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  country: CountryId | 'entrambi';
  period: string;
  definition: string;
}

export interface QuizQuestion {
  id: string;
  axis: ThematicAxis;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyNotesState {
  savedEventIds: string[];
  savedSourceIds: string[];
  personalNotes: string;
  quizAnswers: Record<string, number>;
}
