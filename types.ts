
export enum AppStatus {
  Welcome,
  Briefing,
  Generating,
  Complete,
}

export interface ProjectBrief {
  projectCategory: string[];
  projectGoals: string;
  successMetrics: string;
  timeline: string;
  budget: string;
  targetAudience: string;
  competitors: string;
  platform: string;
  integrations: string;
  hostingSecurity: string;
  brandGuidelines: string;
  designInspirations: string;
  contentNeeds: string;
  marketingNeeds: string;
}

export type QuestionType = 'multiple-choice' | 'text' | 'budget' | 'single-choice';

export interface Question {
  id: keyof ProjectBrief;
  text: string;
  type: QuestionType;
  options?: string[];
}

export interface ChatMessage {
  author: 'user' | 'ai';
  content: string;
}

export interface GeneratedDocs {
  executiveSummary: string;
  projectRequirementsDocument: string;
  technicalSpecifications: string;
  creativeBrief: string;
  competitiveAnalysis: string;
}
