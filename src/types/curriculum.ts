export type TopicStatus = 'not_started' | 'studying' | 'completed';

export type PhaseAccent = 'blue' | 'emerald' | 'amber' | 'violet' | 'rose';

export type SimulatorTab = 'compound' | 'rates' | 'cdb-lci' | 'loss-asymmetry';

export type CalloutVariant = 'analogy' | 'formula' | 'warning' | 'tip' | 'info';

export type AppView =
  | { type: 'roadmap' }
  | { type: 'lesson'; topicId: string }
  | { type: 'simulators'; tab: SimulatorTab; preset?: SimulatorPreset }
  | { type: 'glossary'; highlightTermId?: string };

export interface SimulatorPreset {
  initialAmount?: number;
  monthlyContribution?: number;
  annualRate?: number;
  years?: number;
  nominalRate?: number;
  inflationRate?: number;
  cdbPctCdi?: number;
  lciPctCdi?: number;
  cdiRate?: number;
  days?: number;
}

export interface LessonCallout {
  variant: CalloutVariant;
  title: string;
  content: string[];
  formula?: string;
}

export interface LessonToggle {
  title: string;
  content: string[];
  bullets?: string[];
}

export interface LessonTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface LessonSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { title?: string; text: string }[];
  table?: LessonTable;
  callout?: LessonCallout;
  toggle?: LessonToggle;
}

export interface NumericalExampleStep {
  label: string;
  calculation: string;
  explanation: string;
}

export interface NumericalExample {
  title: string;
  scenario: string;
  steps: NumericalExampleStep[];
  result: string;
  takeaway: string;
  extraToggle?: LessonToggle;
}

export interface PitfallItem {
  title: string;
  mistake: string;
  howToAvoid: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SimulatorLink {
  tab: SimulatorTab;
  label: string;
  description: string;
  preset?: SimulatorPreset;
}

export interface LessonContent {
  lead: string;
  learningGoals: string[];
  sections: LessonSection[];
  analogy: {
    title: string;
    subtitle?: string;
    paragraphs: string[];
    takeaway: string;
  };
  numericalExample: NumericalExample;
  pitfalls: PitfallItem[];
  quiz: QuizQuestion[];
  simulatorLinks?: SimulatorLink[];
  keyTakeaways: string[];
}

export interface Topic {
  id: string;
  phaseId: string;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  readingTimeMinutes: number;
  iconName: string;
  stage: 1 | 2;
  branchLabel: string;
  keyTerms: string[];
  plannedTopics?: string[];
  content?: LessonContent;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  accent: PhaseAccent;
  stage: 1 | 2;
  topics: Topic[];
}

export type GlossaryCategory =
  | 'Base e Matemática'
  | 'Mercado e Instituições'
  | 'Indexadores'
  | 'Renda Fixa'
  | 'Renda Variável'
  | 'Impostos e Custos';

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  category: GlossaryCategory;
  shortDefinition: string;
  fullDefinition: string;
  example?: string;
  relatedTopicId?: string;
}

export interface UserProgress {
  statuses: Record<string, TopicStatus>;
  quizScores: Record<string, { score: number; total: number }>;
  lastVisitedTopicId?: string;
}
