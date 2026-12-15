import React from 'react';
import { Trash2, X } from 'lucide-react';
import { FASHION_GARMENTS, FashionGarment } from '../data/garments';
import { GarmentSketch } from './GarmentSketch';

interface GarmentComparisonMatrixProps {
  selectedIds: string[];
  onRemoveGarment: (id: string) => void;
  onAddGarment: (id: string) => void;
  onClearAll: () => void;
  onInspectGarment: (garment: FashionGarment) => void;
}

export const GarmentComparisonMatrix: React.FC<GarmentComparisonMatrixProps> = ({
  selectedIds,
  onRemoveGarment,
  onAddGarment,
  onClearAll,
  onInspectGarment,
}) => {
  const selectedGarments = selectedIds
    .map((id) => FASHION_GARMENTS.find((g) => g.id === id))
    .filter((g): g is FashionGarment => Boolean(g));

  const availableGarments = FASHION_GARMENTS.filter((g) => !selectedIds.includes(g.id));
  const maxWeightGrams = 1650;

  return (
    <section
      id="so-sanh"
      className="border-t border-stone-300/80 bg-[#f1ede6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-stone-300/90 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
              Đối chiếu trực tiếp · Tối đa 4 trang phục
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Bảng đối chiếu kiểu dáng &amp; trọng lượng
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedGarments.length < 4 && availableGarments.length > 0 && (
              <div className="flex items-center gap-2">
                <label htmlFor="add-garment-compare" className="sr-only">
                  Thêm trang phục để đối chiếu
                </label>
                <select
                  id="add-garment-compare"
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      onAddGarment(e.target.value);
                    }
                  }}
                  className="min-h-[40px] border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 focus:border-[#7f1d1d] focus:outline-none"
                >
                  <option value="">+ Thêm trang phục vào bảng...</option>
                  {availableGarments.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name} ({g.country})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedGarments.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:border-stone-500 hover:text-stone-950 whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xóa danh sách</span>
              </button>
            )}
          </div>
        </div>

        {selectedGarments.length === 0 ? (
          <div className="mt-8 border border-stone-300 bg-[#faf8f5] p-10 text-center">
            <p className="font-serif text-xl text-stone-800">
              Chưa có trang phục nào được chọn để đối chiếu.
            </p>
            <p className="mt-2 text-sm text-stone-600">
              Chọn nút &ldquo;Chọn đối chiếu&rdquo; trên từng thẻ trang phục hoặc chọn nhanh từ danh sách thả xuống.
            </p>
            <button
              type="button"
              onClick={() => {
                onAddGarment('vn-ao-dai-lua');
                onAddGarment('fr-blazer-parisian');
                onAddGarment('it-manto-cashmere');
              }}
              className="mt-5 inline-flex items-center border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Khôi phục 3 mẫu đối chiếu tiêu biểu
            </button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto border border-stone-300 bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#faf8f5]">
                  <th className="w-48 px-5 py-4 text-xs font-semibold tracking-wider uppercase text-stone-500 align-top">
                    Hạng mục đối chiếu
                  </th>
                  {selectedGarments.map((garment) => (
                    <th key={garment.id} className="min-w-[210px] border-l border-stone-200 px-5 py-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block font-mono text-[11px] font-normal text-stone-500">
                            {garment.country} · {garment.archiveCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => onInspectGarment(garment)}
                            className="mt-1 text-left font-serif text-lg font-semibold text-stone-900 hover:text-[#7f1d1d] hover:underline"
                          >
                            {garment.name}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveGarment(garment.id)}
                          aria-label={`Bỏ ${garment.name} khỏi bảng đối chiếu`}
                          className="inline-flex h-8 w-8 items-center justify-center text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-800 shrink-0"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="px-5 py-4 font-medium text-stone-700 align-middle">
                    Phác thảo kiểu dáng
                  </td>
                  {selectedGarments.map((garment) => (
                    <td key={garment.id} className="border-l border-stone-200 px-4 py-3 pattern-grid">
                      <div className="flex justify-center">
                        <GarmentSketch
                          silhouette={garment.silhouetteType}
                          weightGrams={garment.weightGrams}
                          fabricGsm={garment.fabricGsm}
                          className="max-h-[120px] w-auto"
                          compact
                        />
                      </div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="px-5 py-3.5 font-medium text-stone-700">Quốc gia xuất xứ</td>
                  {selectedGarments.map((garment) => (
                    <td key={garment.id} className="border-l border-stone-200 px-5 py-3.5 font-medium text-stone-900">
                      {garment.country} <span className="font-normal text-stone-500">({garment.region})</span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="px-5 py-3.5 font-medium text-stone-700 align-top">Kiểu dáng thiết kế</td>
                  {selectedGarments.map((garment) => (
                    <td key={garment.id} className="border-l border-stone-200 px-5 py-3.5 text-stone-700 leading-relaxed">
                      {garment.designStyleTitle}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="px-5 py-4 font-medium text-stone-700 align-top">Trọng lượng trang phục</td>
                  {selectedGarments.map((garment) => {
                    const widthPct = Math.min(100, Math.round((garment.weightGrams / maxWeightGrams) * 100));
                    return (
                      <td key={garment.id} className="border-l border-stone-200 px-5 py-4">
                        <div className="font-mono text-base font-semibold text-stone-900 tabular-nums">
                          {garment.weightDisplay}
                        </div>
                        <div className="mt-2 h-1.5 w-full bg-stone-200">
                          <div
                            className="h-full bg-[#7f1d1d]"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="px-5 py-3.5 font-medium text-stone-700">Chất liệu &amp; định lượng</td>
                  {selectedGarments.map((garment) => (
                    <td key={garment.id} className="border-l border-stone-200 px-5 py-3.5 text-stone-800">
                      <span className="block">{garment.primaryMaterial}</span>
                      <span className="mt-0.5 block font-mono text-xs text-stone-500 tabular-nums">
                        {garment.fabricGsm} GSM
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="px-5 py-3.5 font-medium text-stone-700">Phom dáng &amp; mùa mặc</td>
                  {selectedGarments.map((garment) => (
                    <td key={garment.id} className="border-l border-stone-200 px-5 py-3.5 text-stone-800">
                      {garment.fitProfile} · <span className="text-stone-600">{garment.seasonality}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
