export interface LandingPageCopy {
  heroTitle: string;
  heroSubtitle: string;
  ctaText: string;
  problemTitle: string;
  problems: Array<{
    id: string;
    title: string;
    description: string;
    stat: string;
    icon: string;
  }>;
  solutionTitle: string;
  solutions: Array<{
    id: string;
    badge: string;
    title: string;
    description: string;
    highlight: string;
    interactiveType: 'student-adaptive' | 'teacher-coach' | 'safety-control' | 'equity-access';
  }>;
  sandboxTitle: string;
  sandboxDescription: string;
  sandboxSteps: Array<{
    step: string;
    title: string;
    description: string;
    timeframe: string;
  }>;
  trustTitle: string;
  evidenceStat: string;
  evidenceLabel: string;
}

export type ToneType = 'empathetic' | 'bold' | 'scholarly' | 'practical';
export type AudienceType = 'teachers' | 'administrators' | 'parents' | 'startups';

export interface PromptConfig {
  solutionName: string;
  audience: AudienceType;
  primaryValue: string;
  tone: ToneType;
  customConcept: string;
}
