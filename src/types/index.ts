export type Grade = 1 | 2 | 3 | 4 | 5 | 6;

export type Difficulty = 'basic' | 'improve' | 'extend';

export type Layout = 'horizontal' | 'vertical';

export type AnswerMode = 'separate' | 'attached' | 'none';

export interface AppConfig {
  grade: Grade;
  topics: string[];
  count: number;
  difficulty: Difficulty;
  layout: Layout;
  columns?: number;
  spacing: number;
  showNumber: boolean;
  showAnswerSpace: boolean;
  answerMode: AnswerMode;
}

export interface MathProblem {
  id: string;
  expression: string;
  answer: string;
  type: string;
}

export interface HistoryRecord {
  id: string;
  date: string;
  grade: Grade;
  count: number;
  config: AppConfig;
  problems: MathProblem[];
}
