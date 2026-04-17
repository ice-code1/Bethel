import { useEffect, useState } from 'react';
import { useCountdown } from '../hooks/useCountdown';

interface HeroSectionProps {
  eventDate: string;
  onAnimationComplete: () => void;
}

export default function HeroSection({ eventDate, onAnimationComplete }: HeroSectionProps) {
  const timeLeft = useCountdown(eventDate);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true);
      setTimeout(() => {
        onAnimationComplete();
      }, 1000);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  return (
    <section
      className={`fixed inset-0 flex items-center justify-center transition-all duration-1000 z-40 ${
        isAnimating ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(255, 255, 255, 0.95) 50%, rgba(168, 85, 247, 0.1) 100%)',
      }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <div className="mb-8">
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 blur-2xl opacity-30 animate-pulse"></div>
            <h1 className="relative text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-700 via-purple-600 to-purple-800 bg-clip-text text-transparent">
              BETHEL HANGOUT
            </h1>
          </div>
          <p className="mt-4 text-xl md:text-2xl text-purple-900 font-light tracking-wide">
            Travail Intercessors Camp
          </p>
        </div>

        <h2 className="text-2xl md:text-3xl text-purple-800 mb-12 font-light">
          Countdown to Bethel Camp
        </h2>

        <div className="flex justify-center gap-4 md:gap-8">
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' },
          ].map((item, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-2xl border border-purple-200 min-w-[80px] md:min-w-[120px]">
                <div className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-purple-700 to-purple-500 bg-clip-text text-transparent">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-sm md:text-base text-purple-600 mt-2 uppercase tracking-wider font-light">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 opacity-60">
          <svg className="w-8 h-8 mx-auto animate-bounce text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
