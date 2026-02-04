interface PrayerCardProps {
  rank: number;
  name: string;
  score: number;
}

export const getRankColor = (rank: number) => {
  if (rank === 1) return "text-yellow-400";
  if (rank === 2) return "text-slate-300";
  if (rank === 3) return "text-orange-600";
  if (rank <= 10) return "text-yellow-200";
  if (rank <= 50) return "text-blue-500";
  if (rank <= 100) return "text-cyan-100";
  return "text-gray-400 opacity-60";
};

export default function PrayerCard({ rank, name, score }: PrayerCardProps) {
  return (
    <div className="flex items-center gap-4 w-[600px] bg-[#EEEBE6] rounded-[12px] my-[12px] h-[64px] justify-between">
      <div
        className={`text-2xl font-bold w-[90px] h-full flex flex-col items-center justify-center ${getRankColor(rank)}`}
      >
        {rank}
      </div>
      <h2 className="text-xl">{name}</h2>
      <p className="text-[18px] opacity-80 w-[120px] flex justify-center">
        {score}pt
      </p>
    </div>
  );
}
