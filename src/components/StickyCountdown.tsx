import AnalogClock from './AnalogClock';
import { useCountdown } from '../hooks/useCountdown';

export default function StickyCountdown({ eventDate, isVisible }: StickyCountdownProps) {
  const timeLeft = useCountdown(eventDate);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-purple-700 text-white shadow-lg backdrop-blur-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">

            {/* Left */}
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-wider">BETHEL <i> Hangout </i> </span>
              <span className="hidden md:inline text-sm opacity-75">
                Travail Intercessors Camp
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">

              {/* Analog Clock */}
              <AnalogClock />

              {/* Days Remaining */}
              <div className="flex flex-col leading-tight">
                <span className="text-2xl md:text-3xl font-bold">
                  {timeLeft.days}
                </span>
                <span className="text-xs opacity-70">
                  Days Remaining
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}