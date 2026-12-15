import React, { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { FashionGarment } from '../data/garments';
import { GarmentSketch } from './GarmentSketch';

interface GarmentDetailModalProps {
  garment: FashionGarment | null;
  onClose: () => void;
  isSelectedForCompare: boolean;
  onToggleCompare: (id: string) => void;
  compareLimitReached: boolean;
}

export const GarmentDetailModal: React.FC<GarmentDetailModalProps> = ({
  garment,
  onClose,
  isSelectedForCompare,
  onToggleCompare,
  compareLimitReached,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [garment?.id]);

  useEffect(() => {
    if (!garment) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [garment, onClose]);

  if (!garment) return null;

  const hasPhoto = Boolean(garment.imagePath) && !imageFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="garment-modal-title"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl border border-stone-300 bg-[#faf8f5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span className="font-mono font-medium text-stone-900">{garment.archiveCode}</span>
            <span aria-hidden="true">·</span>
            <span>{garment.country}</span>
            <span aria-hidden="true">·</span>
            <span>{garment.collectionNote}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ trang phục"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-500 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Left Media & Pattern Sketch */}
            <div className="lg:col-span-6 space-y-4">
              {hasPhoto && (
                <div className="overflow-hidden border border-stone-200 bg-stone-100">
                  <img
                    src={garment.imagePath}
                    alt={`${garment.name} (${garment.country})`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="border-t border-stone-200 bg-white px-4 py-2 font-serif text-xs italic text-stone-600">
                    Ảnh lưu trữ — {garment.name}, xuất xứ {garment.country}.
                  </p>
                </div>
              )}

              <div className="pattern-grid border border-stone-200 p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-600 tabular-nums mb-2">
                  <span>PHÁC THẢO RẬP PHẲNG</span>
                  <span>{garment.weightGrams} G · {garment.fabricGsm} GSM</span>
                </div>
                <div className="flex justify-center">
                  <GarmentSketch
                    silhouette={garment.silhouetteType}
                    weightGrams={garment.weightGrams}
                    fabricGsm={garment.fabricGsm}
                    className="max-h-[240px] w-auto"
                  />
                </div>
                <p className="mt-3 border-t border-stone-300/70 pt-2 text-xs text-stone-600">
                  Phom dáng: {garment.fitProfile} · {garment.designStyleTitle}
                </p>
              </div>
            </div>

            {/* Right Editorial & Specification Grid */}
            <div className="lg:col-span-6">
              <h2
                id="garment-modal-title"
                className="font-serif text-3xl font-semibold tracking-tight text-stone-900"
              >
                {garment.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#7f1d1d]">
                {garment.collectionNote} · Xuất xứ {garment.country}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-stone-700">
                {garment.summary}
              </p>

              <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200 text-sm">
                <div className="py-3">
                  <dt className="text-xs font-medium text-stone-500">Kiểu dáng &amp; cấu trúc cắt may</dt>
                  <dd className="mt-1 text-stone-900 leading-relaxed">{garment.designStyleDetail}</dd>
                </div>
                <div className="grid grid-cols-2 gap-4 py-3">
                  <div>
                    <dt className="text-xs font-medium text-stone-500">Trọng lượng trang phục</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-stone-900 tabular-nums">
                      {garment.weightDisplay}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-stone-500">Định lượng vải</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-stone-900 tabular-nums">
                      {garment.fabricGsm} GSM
                    </dd>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 py-3">
                  <div>
                    <dt className="text-xs font-medium text-stone-500">Quốc gia xuất xứ</dt>
                    <dd className="mt-0.5 text-stone-900">
                      {garment.country} ({garment.region})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-stone-500">Phom dáng &amp; Mùa</dt>
                    <dd className="mt-0.5 text-stone-900">
                      {garment.fitProfile} · {garment.seasonality}
                    </dd>
                  </div>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-medium text-stone-500">Chất liệu dệt chính</dt>
                  <dd className="mt-0.5 text-stone-900">{garment.primaryMaterial}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-stone-500">
                  Chi tiết kỹ thuật may &amp; chất liệu
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-stone-700">
                  {garment.craftHighlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#7f1d1d] mt-0.5 tabular-nums">
                        0{index + 1}.
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5">
                <button
                  type="button"
                  onClick={() => onToggleCompare(garment.id)}
                  disabled={!isSelectedForCompare && compareLimitReached}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelectedForCompare
                      ? 'border border-[#7f1d1d] bg-[#7f1d1d] text-white hover:bg-[#991b1b]'
                      : compareLimitReached
                        ? 'border border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed'
                        : 'border border-stone-900 bg-stone-900 text-white hover:bg-stone-800'
                  }`}
                >
                  {isSelectedForCompare ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Đã thêm vào bảng đối chiếu</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Thêm vào bảng đối chiếu</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:text-stone-950 whitespace-nowrap shrink-0"
                >
                  Đóng hồ sơ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
