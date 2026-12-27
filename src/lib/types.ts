export type Subject =
  | 'history'
  | 'economics'
  | 'geography'
  | 'maths'
  | 'english-lang'
  | 'english-lit'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'computer-applications'
  | 'physical-education'
  | 'mass-media'
  | 'hindi';

export interface Question {
  id: string;
  question: string;
  options: string[]; /* exactly 4 */
  answer: number; /* index into options, 0-3 */
  explanation: string;
  /** Canonical topic slug from src/lib/topics.ts for this subject. */
  topic: string;
  verified: boolean;
  source?: string; /* INTERNAL ONLY, never render */
}

export interface SessionQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}
