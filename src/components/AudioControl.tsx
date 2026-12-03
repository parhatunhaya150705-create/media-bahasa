import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playClickSound, stopNarration } from '../utils/audio';

interface AudioControlProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  compact?: boolean;
}

export const AudioControl: React.FC<AudioControlProps> = ({
  soundEnabled,
  onToggleSound,
  compact = false,
}) => {
  const handleToggle = () => {
    const next = !soundEnabled;
    if (!next) {
      stopNarration();
    } else {
      playClickSound(true);
    }
    onToggleSound();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={soundEnabled ? 'Matikan suara' : 'Aktifkan suara'}
      className={`tactile-button flex items-center gap-2 rounded-xl font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer ${
        compact ? 'px-3 py-2' : 'px-4 py-2'
      } ${
        soundEnabled
          ? 'bg-[#E1F3FF] text-[#3D2D24] border border-[#A9DDF5]'
          : 'bg-white text-[#7D6455] border border-[#594438]/20'
      }`}
    >
      {soundEnabled ? (
        <Volume2 className="w-4 h-4 text-[#D97724] shrink-0" />
      ) : (
        <VolumeX className="w-4 h-4 text-[#7D6455] shrink-0" />
      )}
      <span>{soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
    </button>
  );
};
