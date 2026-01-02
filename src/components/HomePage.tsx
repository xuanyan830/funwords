import { useEffect, useState } from 'react';
import { getHighScore } from '../utils/db';

interface HomePageProps {
  onStartGame: () => void;
}

export default function HomePage({ onStartGame }: HomePageProps) {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    getHighScore().then(setHighScore);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      {/* Logo */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-pixel text-primary mb-4">
          FUNWORDS
        </h1>
        <p className="text-lg md:text-xl text-gray-300">
          高考趣味背单词
        </p>
      </div>

      {/* 最高分显示 */}
      <div className="pixel-border p-6 mb-8 text-center">
        <p className="text-sm text-gray-400 mb-2">HIGHEST SCORE</p>
        <p className="text-3xl text-primary">{highScore}</p>
      </div>

      {/* 开始按钮 */}
      <button
        onClick={onStartGame}
        className="pixel-btn text-lg px-12 py-6"
      >
        START GAME
      </button>

      {/* 游戏说明 */}
      <div className="mt-12 max-w-md text-center text-gray-400 text-xs leading-6">
        <p className="mb-2">游戏规则：</p>
        <p>• 每轮 10 题，答对 +1 分，答错 -1 分</p>
        <p>• 3 条生命，答错扣 1 条</p>
        <p>• 连续答对 3 题获得像素特效</p>
        <p>• 连续答对 5 题获得额外生命</p>
      </div>
    </div>
  );
}
