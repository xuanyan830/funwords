import { useState, useRef } from 'react';
import type { GameState, Question } from '../types/game';
import { updateProgress, setHighScore } from '../utils/db';

interface GamePageProps {
  questions: Question[];
  onGameOver: (result: GameResult) => void;
}

export interface GameResult {
  score: number;
  maxCombo: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
}

export default function GamePage({ questions, onGameOver }: GamePageProps) {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    lives: 3,
    combo: 0,
    maxCombo: 0,
    currentQuestionIndex: 0,
    totalQuestions: questions.length,
    correctCount: 0,
    wrongCount: 0,
    hintsRemaining: 2,
    questions,
  });

  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentQuestion = gameState.questions[gameState.currentQuestionIndex];

  // 播放音效
  const playSound = (type: 'correct' | 'wrong') => {
    // 使用 Web Audio API 生成简单的像素音效
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'correct') {
      oscillator.frequency.value = 800;
      oscillator.type = 'square';
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } else {
      oscillator.frequency.value = 200;
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.2);
    }
  };

  // 处理答题
  const handleAnswer = async (answer: string) => {
    const isCorrect = answer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();

    if (isCorrect) {
      // 答对逻辑
      playSound('correct');
      setFeedback('correct');

      const newCombo = gameState.combo + 1;
      const newScore = gameState.score + 1;

      // 检查连击奖励
      if (newCombo === 5) {
        setGameState(prev => ({ ...prev, lives: Math.min(prev.lives + 1, 3) }));
      }

      await updateProgress(currentQuestion.word.id, true);

      setGameState(prev => ({
        ...prev,
        score: newScore,
        combo: newCombo,
        maxCombo: Math.max(newCombo, prev.maxCombo),
        correctCount: prev.correctCount + 1,
      }));
    } else {
      // 答错逻辑
      playSound('wrong');
      setFeedback('wrong');

      if (containerRef.current) {
        containerRef.current.classList.add('shake');
        setTimeout(() => {
          containerRef.current?.classList.remove('shake');
        }, 300);
      }

      await updateProgress(currentQuestion.word.id, false);

      setGameState(prev => ({
        ...prev,
        score: Math.max(0, prev.score - 1),
        combo: 0,
        lives: prev.lives - 1,
        wrongCount: prev.wrongCount + 1,
      }));
    }

    // 延迟后进入下一题
    setTimeout(() => {
      setFeedback(null);
      setShowHint(false);
      setUserAnswer('');

      const nextIndex = gameState.currentQuestionIndex + 1;

      if (nextIndex >= gameState.totalQuestions || gameState.lives <= 1) {
        // 游戏结束
        endGame();
      } else {
        setGameState(prev => ({ ...prev, currentQuestionIndex: nextIndex }));
      }
    }, 1000);
  };

  // 显示提示
  const handleHint = () => {
    if (gameState.hintsRemaining > 0 && !showHint) {
      setShowHint(true);
      setGameState(prev => ({ ...prev, hintsRemaining: prev.hintsRemaining - 1 }));
    }
  };

  // 结束游戏
  const endGame = async () => {
    const result: GameResult = {
      score: gameState.score,
      maxCombo: gameState.maxCombo,
      correctCount: gameState.correctCount,
      wrongCount: gameState.wrongCount,
      totalQuestions: gameState.totalQuestions,
    };

    await setHighScore(gameState.score);
    onGameOver(result);
  };

  return (
    <div ref={containerRef} className="min-h-screen p-4">
      {/* 顶部状态栏 */}
      <div className="pixel-border p-4 mb-6 bg-gray-900/50">
        <div className="flex justify-between items-center flex-wrap gap-4">
          {/* 生命值 */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 text-2xl">
              {'❤️'.repeat(Math.max(0, gameState.lives))}
            </span>
          </div>

          {/* 分数 */}
          <div className="text-center">
            <p className="text-xs text-gray-400">SCORE</p>
            <p className="text-2xl text-primary">{gameState.score}</p>
          </div>

          {/* 连击 */}
          <div className="text-center">
            <p className="text-xs text-gray-400">COMBO</p>
            <p className="text-2xl text-yellow-400">{gameState.combo}</p>
          </div>

          {/* 提示次数 */}
          <div className="text-center">
            <p className="text-xs text-gray-400">HINTS</p>
            <p className="text-2xl text-blue-400">{gameState.hintsRemaining}</p>
          </div>

          {/* 进度 */}
          <div className="text-center">
            <p className="text-xs text-gray-400">QUESTION</p>
            <p className="text-xl text-white">
              {gameState.currentQuestionIndex + 1}/{gameState.totalQuestions}
            </p>
          </div>
        </div>
      </div>

      {/* 题目区域 */}
      <div className="pixel-border p-6 mb-6 bg-gray-900/50">
        {currentQuestion.type === 'choice' && (
          <div>
            <p className="text-lg mb-6 text-center text-gray-300">
              选择单词的正确释义：
            </p>
            <p className="text-3xl text-primary text-center mb-8">
              {currentQuestion.word.headword}
            </p>
            <p className="text-sm text-gray-400 text-center mb-6">
              {currentQuestion.word.meaning}
            </p>
          </div>
        )}

        {currentQuestion.type === 'spelling' && (
          <div>
            <p className="text-lg mb-6 text-center text-gray-300">
              根据释义拼写单词：
            </p>
            <p className="text-xl text-primary text-center mb-8">
              {currentQuestion.word.meaning}
            </p>
            {showHint && (
              <p className="text-center text-yellow-400 mb-4">
                提示：{currentQuestion.correctAnswer[0].toUpperCase()}...
                ({currentQuestion.correctAnswer.length} 个字母)
              </p>
            )}
          </div>
        )}

        {currentQuestion.type === 'listening' && (
          <div>
            <p className="text-lg mb-6 text-center text-gray-300">
              听音选词：
            </p>
            <button
              onClick={() => {
                const utterance = new SpeechSynthesisUtterance(currentQuestion.word.headword);
                utterance.lang = 'en-US';
                speechSynthesis.speak(utterance);
              }}
              className="pixel-btn mx-auto block mb-6"
            >
              🔊 播放发音
            </button>
          </div>
        )}
      </div>

      {/* 答题区域 */}
      <div className="pixel-border p-6 bg-gray-900/50">
        {feedback && (
          <div className={`text-center mb-4 text-2xl ${feedback === 'correct' ? 'text-primary' : 'text-danger'}`}>
            {feedback === 'correct' ? '✓ CORRECT!' : '✗ WRONG!'}
          </div>
        )}

        {(currentQuestion.type === 'choice' || currentQuestion.type === 'listening') && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => !feedback && handleAnswer(option)}
                disabled={!!feedback}
                className={`pixel-btn text-sm py-4 ${
                  feedback
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-primary hover:text-gray-900'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === 'spelling' && (
          <div>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && userAnswer && handleAnswer(userAnswer)}
              disabled={!!feedback}
              placeholder="输入单词..."
              className="w-full p-4 mb-4 bg-gray-800 border-4 border-primary text-white text-lg rounded-none focus:outline-none focus:ring-4 focus:ring-primary"
              autoComplete="off"
              autoFocus
            />
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={() => userAnswer && handleAnswer(userAnswer)}
                disabled={!userAnswer || !!feedback}
                className={`pixel-btn ${
                  !userAnswer || feedback ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                SUBMIT
              </button>
              <button
                onClick={handleHint}
                disabled={gameState.hintsRemaining === 0 || showHint || !!feedback}
                className={`pixel-btn ${
                  gameState.hintsRemaining === 0 || showHint || feedback
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
              >
                HINT ({gameState.hintsRemaining})
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 连击特效 */}
      {gameState.combo >= 3 && gameState.combo % 3 === 0 && !feedback && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
          <div className="pixel-flash text-6xl text-yellow-400 animate-pulse">
            COMBO x{gameState.combo}!
          </div>
        </div>
      )}
    </div>
  );
}
