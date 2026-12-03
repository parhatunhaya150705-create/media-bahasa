import React, { useRef } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';
import { PPT_IMAGE_SLOTS, PptImageSlotId } from '../data/lessonData';

interface PptImageFrameProps {
  slotId: PptImageSlotId;
  imageUrl?: string;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage?: (slotId: PptImageSlotId) => void;
  className?: string;
  maxHeightClass?: string;
  children?: React.ReactNode;
  hideUploadControls?: boolean;
  customIllustration?: React.ReactNode;
}

export const PptImageFrame: React.FC<PptImageFrameProps> = ({
  slotId,
  imageUrl,
  onUploadImage,
  onRemoveImage,
  className = '',
  maxHeightClass = 'max-h-[340px]',
  children,
  hideUploadControls = false,
  customIllustration,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const slotMeta = PPT_IMAGE_SLOTS.find((s) => s.id === slotId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadImage(slotId, file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUploadImage(slotId, file);
    }
  };

  const renderVisual = () => {
    // 1. User-uploaded original PPT image (highest priority, preserved strictly untouched)
    if (imageUrl) {
      return (
        <img
          src={imageUrl}
          alt={slotMeta?.label || 'Gambar asli PPT'}
          referrerPolicy="no-referrer"
          className={`w-auto max-w-full ${maxHeightClass} h-auto object-contain rounded-2xl block mx-auto`}
        />
      );
    }

    // 2. Built-in generated 3D cartoon raster illustration
    if (slotMeta?.defaultImagePath) {
      return (
        <img
          src={slotMeta.defaultImagePath}
          alt={slotMeta.label}
          referrerPolicy="no-referrer"
          className={`w-auto max-w-full ${maxHeightClass} h-auto object-contain rounded-2xl block mx-auto`}
        />
      );
    }

    // 3. Built-in spotlight crop from generated 4-cat 3D gallery
    if (slotMeta?.spotlightCrop) {
      const { imagePath, leftPercent, topPercent, widthPercent } = slotMeta.spotlightCrop;
      return (
        <div className="relative w-full max-w-[260px] aspect-square rounded-2xl overflow-hidden bg-[#FFF3DF] mx-auto">
          <img
            src={imagePath}
            alt={slotMeta.label}
            referrerPolicy="no-referrer"
            style={{
              width: `${widthPercent}%`,
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
            }}
            className="absolute max-w-none h-auto select-none pointer-events-none"
          />
        </div>
      );
    }

    // 4. Custom detailed cartoon illustration fallback (zero empty boxes)
    if (customIllustration) {
      return <div className="w-full flex items-center justify-center">{customIllustration}</div>;
    }

    return null;
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className={`group relative rounded-3xl bg-white border-2 border-[#A9DDF5] p-3 md:p-4 storybook-shadow flex flex-col items-center justify-center ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="relative w-full flex items-center justify-center">
        {renderVisual()}
        {children}

        {!hideUploadControls && (
          <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity z-20">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              title="Ganti dengan Gambar Asli PPT"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 text-[#594438] border border-[#594438]/15 text-xs font-semibold shadow-sm hover:bg-[#FFF3DF] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#D97724]" />
              <span>{imageUrl ? 'Ganti PPT' : 'Unggah PPT'}</span>
            </button>
            {imageUrl && onRemoveImage && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveImage(slotId);
                }}
                title="Kembalikan ke Ilustrasi Bawaan"
                className="p-1.5 rounded-xl bg-white/95 text-[#9B2C2C] border border-[#594438]/15 shadow-sm hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
