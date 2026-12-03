import React from 'react';
import { X, Keyboard, Presentation, Volume2, ImagePlus, MousePointerClick } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAssets: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, onOpenAssets }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2D24]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-8 storybook-shadow animate-gentle-pop max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#594438]/10">
          <div>
            <p className="text-sm font-medium text-[#7D6455]">Panduan Guru & Murid</p>
            <h2 id="guide-title" className="font-display font-bold text-2xl text-[#594438]">
              Petunjuk Penggunaan CAT ADVENTURE
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup petunjuk"
            className="p-2 rounded-xl bg-[#FFF3DF] hover:bg-[#FFB66D]/40 text-[#594438] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FFF3DF] border border-[#FFB66D]/40 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-[#594438]">
              <MousePointerClick className="w-5 h-5 text-[#D97724]" />
              <span>1. Interaksi Pembelajaran</span>
            </div>
            <p className="text-sm text-[#594438]/90 leading-relaxed">
              Klik tombol <strong>Mulai Belajar</strong> untuk membuka Menu Utama berisi 14 bagian
              pembelajaran (15 halaman berurutan). Semua kartu, pertanyaan, bacaan, dan kuis dapat
              diklik langsung bersama murid.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#E1F3FF] border border-[#A9DDF5] space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-[#594438]">
              <Keyboard className="w-5 h-5 text-[#0284C7]" />
              <span>2. Navigasi Mudah</span>
            </div>
            <p className="text-sm text-[#594438]/90 leading-relaxed">
              Gunakan tombol <strong>Sebelumnya</strong> dan <strong>Berikutnya</strong> di bawah
              layar, pilih langsung nomor halaman, atau tekan tombol panah kiri/kanan pada
              keyboard laptop.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#E1F3FF] border border-[#A9DDF5] space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-[#594438]">
              <Presentation className="w-5 h-5 text-[#0284C7]" />
              <span>3. Mode Presentasi Proyektor</span>
            </div>
            <p className="text-sm text-[#594438]/90 leading-relaxed">
              Aktifkan <strong>Mode Presentasi</strong> untuk tampilan layar penuh rasio 16:9 yang
              nyaman dan jelas dibaca murid dari jarak jauh di layar proyektor kelas.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF3DF] border border-[#FFB66D]/40 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-[#594438]">
              <Volume2 className="w-5 h-5 text-[#D97724]" />
              <span>4. Audio & Narasi Terkendali</span>
            </div>
            <p className="text-sm text-[#594438]/90 leading-relaxed">
              Suara narasi hanya diputar ketika guru menekan tombol baca/audio agar tidak
              mengganggu penjelasan guru. Efek suara kuis dapat dinyalakan atau dimatikan kapan
              saja.
            </p>
          </div>
        </div>

        <div className="mt-5 p-4 rounded-2xl bg-[#FFF3DF]/70 border border-[#594438]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display font-bold text-[#594438] flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-[#D97724]" />
              <span>Aset Gambar Asli PPT</span>
            </p>
            <p className="text-sm text-[#7D6455]">
              Unggah gambar asli dari slide PPT Anda. Gambar akan ditampilkan utuh tanpa dipotong
              atau diubah warnanya, dan tersimpan otomatis di peramban.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAssets();
            }}
            className="tactile-button px-4 py-2.5 rounded-xl bg-[#FFB66D] text-[#3D2D24] font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kelola Gambar PPT
          </button>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="tactile-button px-6 py-2.5 rounded-xl bg-[#594438] text-white font-semibold text-sm cursor-pointer"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
