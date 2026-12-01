"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const initialTime: TimeLeft = {
  days: 3,
  hours: 18,
  minutes: 3,
  seconds: 33,
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function getNextTime(previous: TimeLeft): TimeLeft {
  if (previous.seconds > 0) {
    return { ...previous, seconds: previous.seconds - 1 };
  }
  if (previous.minutes > 0) {
    return { ...previous, minutes: previous.minutes - 1, seconds: 59 };
  }
  if (previous.hours > 0) {
    return { ...previous, hours: previous.hours - 1, minutes: 59, seconds: 59 };
  }
  if (previous.days > 0) {
    return { ...previous, days: previous.days - 1, hours: 23, minutes: 59, seconds: 59 };
  }
  return previous;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getNextTime);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <div className="mt-8 flex items-center justify-center gap-6 sm:mt-10 sm:gap-10 md:gap-12">
      {units.map(({ label, value }) => (
        <div className="flex flex-col items-center" key={label}>
          <span className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
            {pad(value)}
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
