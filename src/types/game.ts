import type { Word } from '../utils/db';

export type QuestionType = 'choice' | 'spelling' | 'listening';

export interface Question {
  id: number;
  type: QuestionType;
  word: Word;
  options?: string[]; // 选择题选项
  correctAnswer: string;
}

export interface GameState {
  score: number;
  lives: number;
  combo: number;
  maxCombo: number;
  currentQuestionIndex: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  hintsRemaining: number;
  questions: Question[];
}
