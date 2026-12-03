import React, { useState } from 'react';
import { Heart, Smile, Sparkles, Star } from 'lucide-react';
import { PptImageSlotId, REFLECTION_QUESTIONS } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { ThinkingStudentIllustration } from './CartoonIllustrations';
import { playCelebrationSound, playClickSound, speakIndonesian } from '../utils/audio';

interface ReflectionActivityProps {
  images: StoredImageMap;
  soundEnabled: boolean;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
}

const Q1_OPTIONS = [
  'Mengenal bagian tubuh kucing',
  'Mengenal ciri-ciri dan warna kucing',
  'Membaca dan menceritakan kucing',
];

const Q2_OPTIONS = [
  'Memiliki empat kaki',
  'Tubuh ditutupi bulu',
  'Memiliki dua telinga dan dua mata',
  'Memiliki ekor',
];

const MOOD_OPTIONS = [
  {
    id: 'sangat-senang',
    label: 'Sangat Senang!',
    message: 'Wah, luar biasa! Semangat terus belajar bersama kucing peliharaan!',
  },
  {
    id: 'senang',
    label: 'Senang',
    message: 'Bagus sekali! Belajar mengamati hewan memang menyenangkan.',
  },
  {
    id: 'cukup',
    label: 'Cukup Senang',
    message: 'Terima kasih sudah mengikuti pelajaran dengan baik hari ini!',
  },
];

export const ReflectionActivity: React.FC<ReflectionActivityProps> = ({
  images,
  soundEnabled,
  onUploadImage,
  onRemoveImage,
}) => {
  const [selectedQ1, setSelectedQ1] = useState<string[]>([]);
  const [selectedQ2, setSelectedQ2] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    playClickSound(soundEnabled);
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSelectMood = (moodId: string, message: string) => {
    setSelectedMood(moodId);
    playCelebrationSound(soundEnabled);
    if (soundEnabled) {
      speakIndonesian(message, true);
    }
  };

  const activeMoodObj = MOOD_OPTIONS.find((m) => m.id === selectedMood);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-6xl mx-auto">
      {/* Left: Student Thinking Illustration */}
      <div className="lg:col-span-5 space-y-4">
        <PptImageFrame
          slotId="refleksi_murid"
          imageUrl={images.refleksi_murid}
          onUploadImage={onUploadImage}
          onRemoveImage={onRemoveImage}
          maxHeightClass="max-h-[320px]"
          customIllustration={<ThinkingStudentIllustration />}
        />

        {activeMoodObj && (
          <div className="rounded-2xl bg-white border-2 border-[#FFB66D] p-4 text-center font-display font-bold text-base md:text-lg text-[#594438] storybook-shadow animate-gentle-pop">
            {activeMoodObj.message}
          </div>
        )}
      </div>

      {/* Right: 3 Reflection Questions */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-5 storybook-shadow space-y-3">
          <h3 className="font-display font-extrabold text-xl text-[#594438]">
            1. {REFLECTION_QUESTIONS[0]}
          </h3>
          <p className="text-sm text-[#7D6455]">
            Ajak murid menjawab secara lisan, lalu pilih respons yang sesuai:
          </p>
          <div className="flex flex-wrap gap-2">
            {Q1_OPTIONS.map((opt) => {
              const active = selectedQ1.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleItem(selectedQ1, setSelectedQ1, opt)}
                  className={`tactile-button px-3.5 py-2 rounded-xl border-2 text-sm font-bold cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24]'
                      : 'bg-[#FFF3DF] border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]'
                  }`}
                >
                  <Star className={`w-4 h-4 ${active ? 'fill-[#3D2D24]' : 'text-[#D97724]'}`} />
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-5 storybook-shadow space-y-3">
          <h3 className="font-display font-extrabold text-xl text-[#594438]">
            2. {REFLECTION_QUESTIONS[1]}
          </h3>
          <div className="flex flex-wrap gap-2">
            {Q2_OPTIONS.map((opt) => {
              const active = selectedQ2.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleItem(selectedQ2, setSelectedQ2, opt)}
                  className={`tactile-button px-3.5 py-2 rounded-xl border-2 text-sm font-bold cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#E1F3FF] border-[#0284C7] text-[#3D2D24]'
                      : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#FFF3DF]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#0284C7]" />
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-[#FFF3DF] border-2 border-[#FFB66D] p-5 storybook-shadow space-y-3">
          <h3 className="font-display font-extrabold text-xl text-[#594438]">
            3. {REFLECTION_QUESTIONS[2]}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MOOD_OPTIONS.map((mood, idx) => {
              const active = selectedMood === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => handleSelectMood(mood.id, mood.message)}
                  className={`tactile-button p-3.5 rounded-2xl border-2 flex items-center justify-center gap-2 font-display font-extrabold text-base cursor-pointer ${
                    active
                      ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24] scale-[1.02]'
                      : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]'
                  }`}
                >
                  {idx === 0 ? (
                    <Heart
                      className={`w-5 h-5 text-[#D97724] ${
                        active ? 'fill-[#D97724] animate-soft-bounce' : ''
                      }`}
                    />
                  ) : (
                    <Smile
                      className={`w-5 h-5 text-[#0284C7] ${
                        active ? 'animate-soft-bounce' : ''
                      }`}
                    />
                  )}
                  <span>{mood.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
