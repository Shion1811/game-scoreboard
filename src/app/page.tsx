import PrayerCard from "../components/prayer-card";
export default function Home() {
  const prayers = [
    { name: "わーーー", score: 200 },
    { name: "jhgfd", score: 100 },
    { name: "云うjhgfCDxzさうぇ", score: 50 },
    { name: "わーーー", score: 200 },
    { name: "jhgfd", score: 100 },
    { name: "云うjhgfCDxzさうぇ", score: 50 },
    { name: "わーーー", score: 200 },
    { name: "jhgfd", score: 100 },
    { name: "云うjhgfCDxzさうぇ", score: 50 },
    { name: "わーーー", score: 200 },
    { name: "jhgfd", score: 100 },
    { name: "云うjhgfCDxzさうぇ", score: 50 },
  ];

  return (
    <main className="">
      <div className=" fixed top-0 left-0 right-0">
        <h1 className="text-[60px] text-center h-[120px] text-shadow">
          シューティングシイタケ
        </h1>
        <h2 className="text-[40px] text-center text-shadow">スコアボード</h2>
      </div>
      <div className="mt-8 flex flex-col items-center overflow-y-auto no-scrollbar top-[200px] relative  h-[calc(100vh-200px)] w-full pb-[60px]">
        <div>
          {prayers.map((prayer, index) => (
            <PrayerCard
              key={index}
              rank={index + 1}
              name={prayer.name}
              score={prayer.score}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
