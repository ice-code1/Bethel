import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          setIsMuted(true);
        });
      }
      setIsPlaying(!isPlaying);
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(() => {
          setIsMuted(true);
        });
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={toggleMute}
        className="relative group"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <div className="relative bg-white border-2 border-purple-300 p-4 rounded-full shadow-2xl hover:shadow-purple-300/50 transition-all group-hover:scale-110">
          {isMuted ? (
            <VolumeX className="w-6 h-6 text-purple-600" />
          ) : (
            <Volume2 className="w-6 h-6 text-purple-600" />
          )}
        </div>
      </button>

      <audio ref={audioRef} loop>
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8e2c3e1.mp3"
          type="audio/mpeg"
        />
      </audio>
    </div>
  );
}
