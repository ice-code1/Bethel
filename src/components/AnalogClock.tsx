import { useEffect, useState } from 'react';

function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  return (
    <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-white flex items-center justify-center bg-white/10 backdrop-blur">
      
      {/* Faded 6:00 reference hand */}
        <div
        className="absolute left-1/2 bottom-1/2 w-[2px] h-5 bg-white/30 origin-bottom"
        style={{ transform: `translateX(-50%) rotate(180deg)` }}
        />

        {/* Hour hand */}
        <div
        className="absolute left-1/2 bottom-1/2 w-[3px] h-4 bg-black origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
        />

        {/* Minute hand */}
        <div
        className="absolute left-1/2 bottom-1/2 w-[2px] h-6 bg-black origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
        />

        {/* Second hand */}
        <div
        className="absolute left-1/2 bottom-1/2 w-[1px] h-6 bg-red-500 origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
        />

      {/* Center dot */}
      <div className="w-2 h-2 bg-black rounded-full z-10" />
    </div>
  );
}

export default AnalogClock;