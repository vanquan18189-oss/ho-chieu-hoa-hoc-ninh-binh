export type ClusterId = 'cum-1' | 'cum-2' | 'cum-3';

export interface ChemistryTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface ChemicalEquation {
  id: string;
  title: string;
  equation: string;
  condition?: string;
  explanation: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface InfographicItem {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
  metricLabel?: string;
  metricValue?: string;
}

export interface FlashcardItem {
  id: string;
  label?: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  badge?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface InteractiveLabConfig {
  id: string;
  type: 'ph-meter' | 'crystal-lattice' | 'alloy-ratio' | 'reaction-balance' | 'fermentation' | 'thermal-kiln';
  title: string;
  description: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  rightId: string;
  explanation: string;
  hint?: string;
}

export interface MatchingOption {
  id: string;
  label: string;
}

export interface MatchingGameConfig {
  title: string;
  subtitle?: string;
  pairs: MatchingPair[];
  options: MatchingOption[];
  summaryAnswer?: string;
  summaryExplanation?: string;
}

export interface KnowledgeFormulaItem {
  label: string;
  formula: string;
}

export interface KnowledgeSectionBlock {
  code: string;
  title: string;
  paragraphs: string[];
  table?: ChemistryTable;
  reactionBox?: {
    items: KnowledgeFormulaItem[];
    note?: string;
  };
  note?: string;
  safetyNote?: string;
}

export interface VideoScriptMilestone {
  timestamp: string;
  title: string;
  description: string;
}

export interface MissionTask {
  id: string;
  badge: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface GreenSquadGameConfig {
  title: string;
  description: string;
  stampTitle: string;
  stampMessage: string;
  missions: MissionTask[];
}

export interface Station {
  id: string;
  code: string;
  clusterId: ClusterId;
  title: string;
  subtitle: string;
  address: string;
  tagline: string;
  coverImage: string;
  intro: string;
  stemValue: string;
  discoveryQuestion: string;
  chemistryTable?: ChemistryTable;
  equations: ChemicalEquation[];
  knowledgeSections?: KnowledgeSectionBlock[];
  processSteps: ProcessStep[];
  gallery?: InfographicItem[];
  infographics: InfographicItem[];
  videoUrl?: string;
  videoScript?: VideoScriptMilestone[];
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
  funFacts: string[];
  closingMessage?: string;
  interactiveLab?: InteractiveLabConfig;
  matchingGame?: MatchingGameConfig;
  greenSquadGame?: GreenSquadGameConfig;
}

export interface Cluster {
  id: ClusterId;
  roman: string;
  name: string;
  subtitle: string;
  chemistryFocus: string;
  accentColor: string;
  tintColor: string;
  stationIds: string[];
}

export interface StationPassportRecord {
  stationId: string;
  bestScore: number;
  stamped: boolean;
  updatedAt?: string;
}

export interface PassportProgress {
  records: Record<string, StationPassportRecord>;
  totalScore: number;
  stampedCount: number;
  lastUpdatedAt?: string;
}
