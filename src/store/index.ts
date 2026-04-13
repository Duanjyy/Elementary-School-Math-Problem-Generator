import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppConfig, HistoryRecord, MathProblem } from '../types';

interface AppState {
  config: AppConfig;
  problems: MathProblem[];
  history: HistoryRecord[];
  setConfig: (config: Partial<AppConfig>) => void;
  setProblems: (problems: MathProblem[]) => void;
  addHistoryRecord: (record: HistoryRecord) => void;
  loadHistoryRecord: (record: HistoryRecord) => void;
}

const DEFAULT_CONFIG: AppConfig = {
  grade: 1,
  topics: ['add_sub_20'], // Default to 1st grade topics
  count: 20,
  difficulty: 'basic',
  layout: 'horizontal',
  spacing: 24,
  showNumber: true,
  showAnswerSpace: true,
  answerMode: 'separate',
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      config: DEFAULT_CONFIG,
      problems: [],
      history: [],
      setConfig: (newConfig) =>
        set((state) => ({ config: { ...state.config, ...newConfig } })),
      setProblems: (problems) => set({ problems }),
      addHistoryRecord: (record) =>
        set((state) => {
          const newHistory = [record, ...state.history].slice(0, 10);
          return { history: newHistory };
        }),
      loadHistoryRecord: (record) =>
        set({
          config: record.config,
          problems: record.problems,
        }),
    }),
    {
      name: 'math-generator-storage',
    }
  )
);
