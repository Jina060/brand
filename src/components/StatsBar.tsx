import { useEffect, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const statsData: Stat[] = [
  { value: 10, suffix: "M+", label: "Satisfied Client" },
  { value: 80, suffix: "k+", label: "Positive Feedback" },
  { value: 10, suffix: "M+", label: "Satisfied Client" },
  { value: 8, suffix: "M+", label: "Returning Client" },
];

function StatsBar() {
  const [counts, setCounts] = useState<number[]>(statsData.map(() => 0));

  useEffect(() => {
    const timers = statsData.map((stat, index) => {
      let start = 0;
      const end = stat.value;
      const duration = 1500; // 1.5s animation
      const increment = end / (duration / 30);

      const interval = setInterval(() => {
        start += increment;

        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = start >= end ? end : start;
          return updated;
        });

        if (start >= end) clearInterval(interval);
      }, 30);

      return interval;
    });

    return () => timers.forEach(clearInterval);
  }, []);

  return (
    <div
      className="
      w-full
      rounded-md text-white lg:py-5 py-8 px-5
      grid grid-cols-2 lg:grid-cols-4 items-center justify-around gap-6 border-2 border-[#4C7501] lg:mb-14
      "
      style={{
        background: `linear-gradient(90deg,
          #4A3410 0%,
          #578404 50%,
          #515C0A 80%
        )`,
      }}
    >
      {statsData.map((stat, index) => (
        <div
          key={index}
          className="text-center flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-4xl font-semiboldbold tracking-wide">
            {Math.floor(counts[index])}
            {stat.suffix}
          </h2>
          <p className="text-sm md:text-base mt-2">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;