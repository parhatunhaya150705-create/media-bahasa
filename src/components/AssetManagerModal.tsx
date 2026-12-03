import React from 'react';
import { ImagePlus, Trash2, X, CheckCircle2 } from 'lucide-react';
import { PPT_IMAGE_SLOTS, PptImageSlotId } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { ThinkingStudentIllustration } from './CartoonIllustrations';

interface AssetManagerModalProps {
  isOpen: boolean;
  images: StoredImageMap;
  onClose: () => void;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
  onClearAll: () => void;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  images,
  onClose,
  onUploadImage,
  onRemoveImage,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const uploadedCount = Object.keys(images).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2D24]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assets-title"
    >
      <div className="w-full max-w-4xl rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-8 storybook-shadow animate-gentle-pop max-h-[90vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#594438]/12">
          <div>
            <p className="text-sm font-semibold text-[#7D6455]">
              {uploadedCount} gambar PPT khusus · Ilustrasi kartun 3D bawaan aktif di semua halaman
            </p>
            <h2 id="assets-title" className="font-display font-bold text-2xl text-[#594438]">
              Kelola Gambar Pembelajaran &amp; Aset PPT
            </h2>
            <p className="text-sm text-[#7D6455] mt-1">
              Seluruh halaman sudah memiliki ilustrasi kartun 3D bawaan. Jika ingin memakai gambar
              asli dari slide PPT Anda, unggah pada bagian terkait dan gambar akan ditampilkan
              utuh tanpa dipotong.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengelola gambar"
            className="p-2 rounded-xl bg-[#FFF3DF] hover:bg-[#FFB66D]/40 text-[#594438] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 overflow-y-auto pr-1 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {PPT_IMAGE_SLOTS.map((slot) => {
            const customUrl = images[slot.id];
            return (
              <div
                key={slot.id}
                className="rounded-2xl border border-[#A9DDF5] bg-[#FFF3DF]/55 p-4 flex items-center gap-4"
              >
                <div className="w-24 h-24 rounded-xl bg-white border border-[#A9DDF5] flex items-center justify-center shrink-0 overflow-hidden p-1 relative">
                  {customUrl ? (
                    <img
                      src={customUrl}
                      alt={slot.label}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : slot.defaultImagePath ? (
                    <img
                      src={slot.defaultImagePath}
                      alt={slot.label}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain rounded-lg"
                    />
                  ) : slot.spotlightCrop ? (
                    <div className="relative w-full h-full overflow-hidden rounded-lg">
                      <img
                        src={slot.spotlightCrop.imagePath}
                        alt={slot.label}
                        referrerPolicy="no-referrer"
                        style={{
                          width: `${slot.spotlightCrop.widthPercent}%`,
                          left: `${slot.spotlightCrop.leftPercent}%`,
                          top: `${slot.spotlightCrop.topPercent}%`,
                        }}
                        className="absolute max-w-none h-auto"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ThinkingStudentIllustration />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#0284C7]">{slot.slideHint}</span>
                    {customUrl && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>PPT Asli</span>
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold text-sm text-[#594438] truncate">
                    {slot.label}
                  </p>
                  <p className="text-xs text-[#7D6455] line-clamp-2">{slot.description}</p>

                  <div className="flex items-center gap-2 pt-1">
                    <label className="px-3 py-1.5 rounded-lg bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-bold text-xs cursor-pointer inline-flex items-center gap-1.5">
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>{customUrl ? 'Ganti PPT' : 'Unggah PPT'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadImage(slot.id, file);
                          e.target.value = '';
                        }}
                      />
                    </label>

                    {customUrl && (
                      <button
                        type="button"
                        onClick={() => onRemoveImage(slot.id)}
                        className="p-1.5 rounded-lg bg-white border border-[#594438]/15 text-[#9B2C2C] hover:bg-red-50 cursor-pointer"
                        title="Kembalikan ke ilustrasi bawaan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-[#594438]/12 flex flex-wrap items-center justify-between gap-3">
          {uploadedCount > 0 ? (
            <button
              type="button"
              onClick={onClearAll}
              className="px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-bold hover:bg-red-100 cursor-pointer"
            >
              Kembalikan Semua ke Ilustrasi Bawaan
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="tactile-button px-6 py-2.5 rounded-xl bg-[#594438] text-white font-semibold text-sm cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
