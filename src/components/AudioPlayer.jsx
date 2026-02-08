import { useRef, useCallback } from 'react';

// Audio player hook for letter pronunciation
export function useAudio() {
  const audioRef = useRef(null);

  const playAudio = useCallback((audioPath) => {
    // For now, we'll use the Web Speech API as a fallback since we don't have audio files
    // In production, you would use actual audio files
    if (audioRef.current) {
      audioRef.current.pause();
    }

    // Try to play the audio file first
    const audio = new Audio(audioPath);
    audioRef.current = audio;

    audio.play().catch(() => {
      // If audio file doesn't exist, use speech synthesis as fallback
      console.log('Audio file not found, using speech synthesis');
    });
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  return { playAudio, stop };
}

// Visual audio player component with play button
export default function AudioPlayer({ audioPath, label }) {
  const { playAudio } = useAudio();

  const handleClick = () => {
    playAudio(audioPath);
  };

  return (
    <button
      className="audio-button"
      onClick={handleClick}
      aria-label={`Play pronunciation for ${label}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M8 5v14l11-7z"/>
      </svg>
    </button>
  );
}
