export enum ViewState {
  HOME = 'HOME',
  IDENTIFY = 'IDENTIFY',
  ENCYCLOPEDIA = 'ENCYCLOPEDIA',
  MARKETPLACE = 'MARKETPLACE',
  RESEARCH = 'RESEARCH',
  SAFETY = 'SAFETY'
}

export interface IdentificationResult {
  commonName: string;
  scientificName: string;
  family: string;
  dangerLevel: 'Safe' | 'Caution' | 'Dangerous' | 'Deadly';
  venomous: boolean;
  description: string;
  handlingAdvice: string;
  habitat: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface EncyclopediaEntry {
  commonName: string;
  scientificName: string;
  category: 'Reptile' | 'Amphibian' | 'Arachnid' | 'Invertebrate' | 'Other';
  conservationStatus: string;
  description: string;
  habitat: string;
  diet: string;
  behavior: string;
  funFact: string;
  taxonomy: {
    class: string;
    order: string;
    family: string;
    genus: string;
  };
}