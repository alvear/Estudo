import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Headphones } from 'lucide-react';

export default function AudioPlayer({ audioUrl, duration }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const intervalRef = useRef(null);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const skipBackward = () => {
    setCurrentTime(prev => Math.max(0, prev - 15));
  };

  const skipForward = () => {
    setCurrentTime(prev => Math.min(duration, prev + 15));
  };

  const cyclePlaybackRate = () => {
    const rates = [1, 1.25, 1.5, 2];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    setPlaybackRate(rates[nextIndex]);
  };

  const handleProgressChange = (e) => {
    setCurrentTime(Number(e.target.value));
  };

  // Simulate playback
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + playbackRate;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, playbackRate, duration]);

  const progressPercent = (currentTime / duration) * 100;

  return (
    <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
      <div className="flex items-center gap-2 mb-4">
        <Headphones className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-blue-900">Ouvir Noticia</span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="relative">
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={handleProgressChange}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #2563eb ${progressPercent}%, #e5e7eb ${progressPercent}%)`
            }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={skipBackward}
          className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
          title="Voltar 15s"
        >
          <SkipBack className="w-6 h-6" />
        </button>

        <button
          onClick={togglePlay}
          className="p-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-0.5" />
          )}
        </button>

        <button
          onClick={skipForward}
          className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
          title="Avancar 15s"
        >
          <SkipForward className="w-6 h-6" />
        </button>

        <button
          onClick={cyclePlaybackRate}
          className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
        >
          {playbackRate}x
        </button>

        <div className="flex items-center gap-2 ml-4">
          <Volume2 className="w-5 h-5 text-gray-500" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-20 h-1.5 rounded-lg appearance-none cursor-pointer bg-gray-300"
          />
        </div>
      </div>

      <p className="text-center text-sm text-gray-500 mt-4">
        Narrado por: Voz Feminina (PT-BR)
      </p>
    </div>
  );
}
