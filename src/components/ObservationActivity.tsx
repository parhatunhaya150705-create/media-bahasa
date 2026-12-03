import React, { useRef, useState } from 'react';
import { MapPin, Move, RotateCcw, Volume2 } from 'lucide-react';
import { CAT_BODY_PARTS, PptImageSlotId } from '../data/lessonData';
import {
  PinPositionMap,
  StoredImageMap,
  loadBodyPinPositions,
  saveBodyPinPositions,
} from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { playClickSound, speakIndonesian } from '../utils/audio';

interface ObservationActivityProps {
  images: StoredImageMap;
  soundEnabled: boolean;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
}

export const ObservationActivity: React.FC<ObservationActivityProps> = ({
  images,
  soundEnabled,
  onUploadImage,
  onRemoveImage,
}) => {
  const [selectedPartId, setSelectedPartId] = useState<string>('kepala');
  const [showPins, setShowPins] = useState<boolean>(true);
  const [editPinsMode, setEditPinsMode] = useState<boolean>(false);
  const [pinPositions, setPinPositions] = useState<PinPositionMap>(() => loadBodyPinPositions());
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const selectedPart =
    CAT_BODY_PARTS.find((p) => p.id === selectedPartId) || CAT_BODY_PARTS[0];

  const handleSelectPart = (partId: string, name: string, description: string) => {
    playClickSound(soundEnabled);
    setSelectedPartId(partId);
    if (soundEnabled) {
      speakIndonesian(`${name}. ${description}`, soundEnabled);
    }
  };

  const handleImageAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!editPinsMode || !overlayRef.current) return;
    const rect = overlayRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    const updated: PinPositionMap = {
      ...pinPositions,
      [selectedPartId]: { x: Math.round(x), y: Math.round(y) },
    };
    setPinPositions(updated);
    saveBodyPinPositions(updated);
    playClickSound(soundEnabled);
  };

  const handleResetPins = () => {
    playClickSound(soundEnabled);
    setPinPositions({});
    saveBodyPinPositions({});
  };

  const hasImage = true;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Original PPT Cat Image with optional pin markers */}
      <div className="lg:col-span-7 flex flex-col gap-3">
        <PptImageFrame
          slotId="kucing_bagian_tubuh"
          imageUrl={images.kucing_bagian_tubuh}
          onUploadImage={onUploadImage}
          onRemoveImage={onRemoveImage}
          maxHeightClass="max-h-[380px]"
          className="flex-1"
          hideUploadControls={editPinsMode}
        >
          {hasImage && showPins && (
            <div
              ref={overlayRef}
              onClick={handleImageAreaClick}
              className={`absolute inset-0 rounded-2xl ${
                editPinsMode ? 'cursor-crosshair ring-2 ring-[#FFB66D]' : ''
              }`}
            >
              {CAT_BODY_PARTS.map((part, idx) => {
                const pos = pinPositions[part.id] || {
                  x: part.defaultX,
                  y: part.defaultY,
                };
                const isSelected = part.id === selectedPartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={(ev) => {
                      ev.stopPropagation();
                      handleSelectPart(part.id, part.name, part.description);
                    }}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-full font-display font-bold text-xs md:text-sm shadow-md transition-transform cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#FFB66D] text-[#3D2D24] scale-110 ring-2 ring-white z-20'
                        : 'bg-white/95 text-[#594438] border border-[#594438]/20 hover:scale-105 z-10'
                    }`}
                  >
                    <span className="tabular-nums">{idx + 1}.</span>
                    <span>{part.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </PptImageFrame>

        {hasImage && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setShowPins((v) => !v);
                  if (showPins) setEditPinsMode(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#A9DDF5] text-xs font-semibold text-[#594438] flex items-center gap-1.5 cursor-pointer hover:bg-[#E1F3FF]"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D97724]" />
                <span>{showPins ? 'Sembunyikan Penanda' : 'Tampilkan Penanda'}</span>
              </button>

              {showPins && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setEditPinsMode((v) => !v);
                  }}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                    editPinsMode
                      ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24]'
                      : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#FFF3DF]'
                  }`}
                >
                  <Move className="w-3.5 h-3.5" />
                  <span>{editPinsMode ? 'Selesai Atur Posisi' : 'Atur Posisi Penanda'}</span>
                </button>
              )}

              {showPins && Object.keys(pinPositions).length > 0 && (
                <button
                  type="button"
                  onClick={handleResetPins}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#594438]/15 text-xs font-semibold text-[#7D6455] flex items-center gap-1 cursor-pointer hover:bg-[#FFF3DF]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Penanda</span>
                </button>
              )}
            </div>

            {editPinsMode && (
              <p className="text-xs font-semibold text-[#D97724]">
                Klik pada gambar untuk memindahkan penanda &ldquo;{selectedPart.name}&rdquo;
              </p>
            )}
          </div>
        )}
      </div>

      {/* Right: Interactive Body Part Cards & Explanation */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
          {CAT_BODY_PARTS.map((part, idx) => {
            const active = part.id === selectedPartId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => handleSelectPart(part.id, part.name, part.description)}
                className={`tactile-button p-4 rounded-2xl border-2 text-left cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24]'
                    : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]/60'
                }`}
              >
                <p className="text-xs font-semibold opacity-75 tabular-nums">Bagian {idx + 1}</p>
                <p className="font-display font-extrabold text-lg md:text-xl mt-0.5">
                  {part.name}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active explanation card */}
        <div
          key={selectedPart.id}
          className="rounded-3xl bg-[#E1F3FF] border-2 border-[#A9DDF5] p-5 md:p-6 animate-gentle-pop flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#7D6455]">Bagian Tubuh Kucing</p>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl text-[#594438]">
                {selectedPart.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(`${selectedPart.name}. ${selectedPart.description}`, true)
              }
              className="tactile-button px-3.5 py-2 rounded-xl bg-white border border-[#A9DDF5] text-[#594438] text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Volume2 className="w-4 h-4 text-[#D97724]" />
              <span>Bacakan</span>
            </button>
          </div>
          <p className="text-base md:text-lg text-[#594438] leading-relaxed font-medium">
            {selectedPart.description}
          </p>
        </div>
      </div>
    </div>
  );
};
