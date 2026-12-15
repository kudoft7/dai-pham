import React, { useState } from 'react';
import { ArrowUpRight, Check, Layers, Plus } from 'lucide-react';
import { FashionGarment } from '../data/garments';
import { GarmentSketch } from './GarmentSketch';

interface GarmentCardProps {
  garment: FashionGarment;
  isSelectedForCompare: boolean;
  onToggleCompare: (id: string) => void;
  onSelectDetail: (garment: FashionGarment) => void;
  compareLimitReached: boolean;
}

export const GarmentCard: React.FC<GarmentCardProps> = ({
  garment,
  isSelectedForCompare,
  onToggleCompare,
  onSelectDetail,
  compareLimitReached,
}) => {
  const [showPattern, setShowPattern] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const hasPhoto = Boolean(garment.imagePath) && !imageFailed;
  const displayPattern = !hasPhoto || showPattern;

  return (
    <article className="flex flex-col bg-white border border-stone-200/90 transition-all duration-150 hover:border-stone-400">
      {/* Media / Flat Pattern Plate */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone-200/90 bg-stone-100">
        {displayPattern ? (
          <div className="pattern-grid flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 tabular-nums">
              <span>{garment.archiveCode}</span>
              <span>ĐỊNH LƯỢNG {garment.fabricGsm} GSM</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <GarmentSketch
                silhouette={garment.silhouetteType}
                weightGrams={garment.weightGrams}
                fabricGsm={garment.fabricGsm}
                className="max-h-[190px] w-auto"
              />
            </div>
            <div className="flex items-center justify-between border-t border-stone-300/70 pt-2 text-[11px] text-stone-600">
              <span>Phác thảo rập phẳng</span>
              <span className="font-mono tabular-nums">{garment.fitProfile}</span>
            </div>
          </div>
        ) : (
          <>
            <img
              src={garment.imagePath}
              alt={`${garment.name} (${garment.country}) — ${garment.designStyleTitle}`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[11px] tracking-wide text-stone-100 tabular-nums">
              {garment.archiveCode}
            </span>
          </>
        )}

        {hasPhoto && (
          <button
            type="button"
            onClick={() => setShowPattern((prev) => !prev)}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 border border-stone-300 bg-[#faf8f5]/95 px-2.5 py-1 text-xs font-medium text-stone-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d] whitespace-nowrap shrink-0"
            title={showPattern ? 'Chuyển sang ảnh studio' : 'Xem phác thảo rập phẳng'}
          >
            <Layers className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
            <span>{showPattern ? 'Ảnh studio' : 'Phác thảo rập'}</span>
          </button>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Zero-Pill Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-600">
          <span className="font-semibold text-[#7f1d1d]">{garment.country}</span>
          <span aria-hidden="true">·</span>
          <span>{garment.category}</span>
          <span aria-hidden="true">·</span>
          <span>{garment.eraNote}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-stone-900">
          {garment.name}
        </h3>

        {/* Core Requested Attributes: Style, Weight, Country of Origin */}
        <dl className="mt-5 divide-y divide-stone-200/80 border-y border-stone-200/80 text-sm">
          <div className="py-2.5">
            <dt className="text-xs font-medium text-stone-500">Kiểu dáng thiết kế</dt>
            <dd className="mt-0.5 text-stone-800 leading-snug">{garment.designStyleTitle}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-xs font-medium text-stone-500 shrink-0">Trọng lượng</dt>
            <dd className="font-mono text-sm font-medium text-stone-900 tabular-nums text-right">
              {garment.weightDisplay}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-xs font-medium text-stone-500 shrink-0">Quốc gia xuất xứ</dt>
            <dd className="text-sm font-medium text-stone-800 text-right">
              {garment.country} ({garment.region})
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-xs font-medium text-stone-500 shrink-0">Chất liệu chính</dt>
            <dd className="text-xs text-stone-700 text-right truncate max-w-[200px]" title={garment.primaryMaterial}>
              {garment.primaryMaterial}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => onSelectDetail(garment)}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[#7f1d1d] hover:decoration-[#7f1d1d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d] whitespace-nowrap shrink-0"
          >
            <span>Hồ sơ trang phục</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(garment.id)}
            disabled={!isSelectedForCompare && compareLimitReached}
            className={`inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d] ${
              isSelectedForCompare
                ? 'border border-[#7f1d1d] bg-[#7f1d1d] text-white hover:bg-[#991b1b]'
                : compareLimitReached
                  ? 'border border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed'
                  : 'border border-stone-300 bg-[#faf8f5] text-stone-800 hover:border-stone-500 hover:bg-white'
            }`}
          >
            {isSelectedForCompare ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đang đối chiếu</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chọn đối chiếu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
