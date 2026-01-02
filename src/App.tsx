import { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import GamePage, { type GameResult } from './components/GamePage';
import ResultPage from './components/ResultPage';
import { initDB, addWords, hasWords } from './utils/db';
import { generateQuestions } from './utils/questionGenerator';
import { sampleWords } from './data/words';
import type { Question } from './types/game';

type Screen = 'home' | 'game' | 'result';

function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // 初始化数据库和单词数据
  useEffect(() => {
    const initializeApp = async () => {
      try {
        console.log('Initializing database...');
        await initDB();
        console.log('Database initialized');

        // 检查是否已有单词数据
        const hasExistingWords = await hasWords();
        console.log('Has existing words:', hasExistingWords);

        if (!hasExistingWords) {
          console.log('Adding sample words...');
          await addWords(sampleWords);
          console.log('Sample words added');
        } else {
          console.log('Words already exist, skipping import');
        }

        setIsInitialized(true);
        console.log('App initialized successfully');
      } catch (error) {
        console.error('Failed to initialize app:', error);
        // 即使失败也设置为 true，允许应用继续运行
        setIsInitialized(true);
      }
    };

    initializeApp();
  }, []);

  const handleStartGame = async () => {
    try {
      // 生成10道题目
      const generatedQuestions = await generateQuestions(sampleWords, 10);
      setQuestions(generatedQuestions);
      setScreen('game');
    } catch (error) {
      console.error('Failed to start game:', error);
    }
  };

  const handleGameOver = (result: GameResult) => {
    setGameResult(result);
    setScreen('result');
  };

  const handleRestart = () => {
    handleStartGame();
  };

  const handleHome = () => {
    setScreen('home');
    setGameResult(null);
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-primary text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {screen === 'home' && <HomePage onStartGame={handleStartGame} />}
      {screen === 'game' && <GamePage questions={questions} onGameOver={handleGameOver} />}
      {screen === 'result' && gameResult && (
        <ResultPage result={gameResult} onRestart={handleRestart} onHome={handleHome} />
      )}
    </>
  );
}

export default App;
