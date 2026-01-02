import type { Word } from '../utils/db';
import type { Question, QuestionType } from '../types/game';

export async function generateQuestions(words: Word[], count: number = 10): Promise<Question[]> {
  const questions: Question[] = [];
  const shuffledWords = [...words].sort(() => Math.random() - 0.5).slice(0, count);

  for (let i = 0; i < shuffledWords.length; i++) {
    const word = shuffledWords[i];
    const questionTypes: QuestionType[] = ['choice', 'spelling', 'listening'];
    const type = questionTypes[i % 3]; // 轮流生成不同题型

    const question: Question = {
      id: i,
      type,
      word,
      correctAnswer: word.headword,
    };

    if (type === 'choice' || type === 'listening') {
      // 生成干扰项
      const distractors = generateDistractors(word, words, 3);
      question.options = shuffleArray([word.headword, ...distractors]);
    }

    questions.push(question);
  }

  return questions;
}

function generateDistractors(correctWord: Word, allWords: Word[], count: number): string[] {
  const distractors: string[] = [];
  const availableWords = allWords.filter(w => w.id !== correctWord.id);

  // 优先选择长度相似的单词作为干扰项
  const lengthSimilar = availableWords
    .filter(w => Math.abs(w.headword.length - correctWord.headword.length) <= 2)
    .sort(() => Math.random() - 0.5)
    .slice(0, count);

  for (const word of lengthSimilar) {
    if (distractors.length < count) {
      distractors.push(word.headword);
    }
  }

  // 如果不够，随机补充
  while (distractors.length < count && availableWords.length > distractors.length) {
    const random = availableWords[Math.floor(Math.random() * availableWords.length)];
    if (!distractors.includes(random.headword)) {
      distractors.push(random.headword);
    }
  }

  return distractors;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
