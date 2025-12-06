export interface SymbolData {
  name: string;
  meaning: string;
}

export interface EmotionData {
  name: string;
  intensity: number; // 1-10 scale
  description: string;
}

// Fields are optional to allow progressive loading
export interface DreamAnalysisResult {
  summary?: string;
  visualDescription?: string;
  
  symbols?: SymbolData[];
  emotionalJourney?: string;
  emotions?: EmotionData[];
  
  patterns?: string[];
  questions?: string[];
}

export interface DreamEntry {
  id: string;
  date: string;
  text: string;
  analysis: DreamAnalysisResult | null;
  imageUrl?: string;
}

export enum AppState {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}