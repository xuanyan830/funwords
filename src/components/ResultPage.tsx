import type { GameResult } from './GamePage';

interface ResultPageProps {
  result: GameResult;
  onRestart: () => void;
  onHome: () => void;
}

export default function ResultPage({ result, onRestart, onHome }: ResultPageProps) {
  const getMedalRank = (score: number, total: number): string => {
    const accuracy = score / total;
    if (accuracy >= 0.9) return 'S';
    if (accuracy >= 0.7) return 'A';
    if (accuracy >= 0.5) return 'B';
    return 'C';
  };

  const getMedalColor = (rank: string): string => {
    switch (rank) {
      case 'S': return 'text-yellow-400';
      case 'A': return 'text-primary';
      case 'B': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const rank = getMedalRank(result.score, result.totalQuestions);
  const accuracy = result.totalQuestions > 0
    ? Math.round((result.correctCount / result.totalQuestions) * 100)
    : 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="pixel-border p-8 bg-gray-900/50 max-w-lg w-full">
        {/* 标题 */}
        <h2 className="text-3xl text-center text-primary mb-8">GAME OVER</h2>

        {/* 奖牌 */}
        <div className="text-center mb-8">
          <div className={`text-8xl mb-4 ${getMedalColor(rank)}`}>
            {rank === 'S' ? '🏆' : rank === 'A' ? '🥇' : rank === 'B' ? '🥈' : '🥉'}
          </div>
          <div className={`text-6xl ${getMedalColor(rank)}`}>RANK {rank}</div>
        </div>

        {/* 统计数据 */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">SCORE</span>
            <span className="text-2xl text-primary">{result.score}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">ACCURACY</span>
            <span className="text-xl text-white">{accuracy}%</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">MAX COMBO</span>
            <span className="text-xl text-yellow-400">{result.maxCombo}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">CORRECT</span>
            <span className="text-xl text-green-400">{result.correctCount}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">WRONG</span>
            <span className="text-xl text-red-400">{result.wrongCount}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-800/50 border-2 border-primary">
            <span className="text-gray-400">TOTAL</span>
            <span className="text-xl text-white">{result.totalQuestions}</span>
          </div>
        </div>

        {/* 评语 */}
        <div className="text-center mb-8 text-sm text-gray-400">
          {rank === 'S' && '完美表现！你真是单词大师！🎉'}
          {rank === 'A' && '太棒了！继续保持！💪'}
          {rank === 'B' && '不错的成绩！再接再厉！👍'}
          {rank === 'C' && '还需要多练习哦！加油！💪'}
        </div>

        {/* 按钮组 */}
        <div className="flex flex-col gap-4">
          <button
            onClick={onRestart}
            className="pixel-btn text-lg py-4"
          >
            PLAY AGAIN
          </button>
          <button
            onClick={onHome}
            className="pixel-btn text-lg py-4"
          >
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
