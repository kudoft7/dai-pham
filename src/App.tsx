import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  LayoutGrid,
  Plus,
  RotateCcw,
  Search,
  Table2,
} from 'lucide-react';
import {
  FASHION_GARMENTS,
  FashionGarment,
  GarmentCategory,
  HERO_ATELIER_IMAGE,
  RegionName,
} from './data/garments';
import { GarmentCard } from './components/GarmentCard';
import { GarmentDetailModal } from './components/GarmentDetailModal';
import { GarmentComparisonMatrix } from './components/GarmentComparisonMatrix';
import { GarmentSketch } from './components/GarmentSketch';

type WeightBucket = 'all' | 'light' | 'medium' | 'heavy';
type SortOption = 'default' | 'weight-asc' | 'weight-desc' | 'gsm-desc';
type ViewMode = 'cards' | 'table';

const CATEGORY_FILTERS: Array<{ label: string; value: 'all' | GarmentCategory }> = [
  { label: 'Tất cả phân loại', value: 'all' },
  { label: 'Áo khoác & Tailoring', value: 'Áo khoác & Tailoring' },
  { label: 'Di sản cách tân', value: 'Di sản cách tân' },
  { label: 'Đầm & Trang phục dạ hội', value: 'Đầm & Trang phục dạ hội' },
  { label: 'Denim & Đồ dệt kim', value: 'Denim & Đồ dệt kim' },
];

const REGIONS: Array<'all' | RegionName> = ['all', 'Châu Á', 'Châu Âu', 'Bắc Mỹ'];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | GarmentCategory>('all');
  const [regionFilter, setRegionFilter] = useState<'all' | RegionName>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [weightBucket, setWeightBucket] = useState<WeightBucket>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [selectedDetailGarment, setSelectedDetailGarment] = useState<FashionGarment | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([
    'vn-ao-dai-lua',
    'fr-blazer-parisian',
    'it-manto-cashmere',
  ]);

  const countriesList = useMemo(() => {
    const unique = Array.from(new Set(FASHION_GARMENTS.map((g) => g.country)));
    return unique.sort((a, b) => a.localeCompare(b, 'vi'));
  }, []);

  const filteredGarments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = FASHION_GARMENTS.filter((garment) => {
      if (categoryFilter !== 'all' && garment.category !== categoryFilter) return false;
      if (regionFilter !== 'all' && garment.region !== regionFilter) return false;
      if (countryFilter !== 'all' && garment.country !== countryFilter) return false;

      if (weightBucket === 'light' && garment.weightGrams >= 650) return false;
      if (weightBucket === 'medium' && (garment.weightGrams < 650 || garment.weightGrams > 1000)) {
        return false;
      }
      if (weightBucket === 'heavy' && garment.weightGrams <= 1000) return false;

      if (query) {
        const searchable = [
          garment.name,
          garment.collectionNote,
          garment.country,
          garment.region,
          garment.category,
          garment.designStyleTitle,
          garment.designStyleDetail,
          garment.primaryMaterial,
          garment.fitProfile,
          `${garment.weightGrams}`,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });

    if (sortBy === 'weight-asc') {
      return [...list].sort((a, b) => a.weightGrams - b.weightGrams);
    }
    if (sortBy === 'weight-desc') {
      return [...list].sort((a, b) => b.weightGrams - a.weightGrams);
    }
    if (sortBy === 'gsm-desc') {
      return [...list].sort((a, b) => b.fabricGsm - a.fabricGsm);
    }
    return list;
  }, [searchQuery, categoryFilter, regionFilter, countryFilter, weightBucket, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'all' ||
    regionFilter !== 'all' ||
    countryFilter !== 'all' ||
    weightBucket !== 'all' ||
    sortBy !== 'default';

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setRegionFilter('all');
    setCountryFilter('all');
    setWeightBucket('all');
    setSortBy('default');
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const handleAddCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id) || prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-[#faf8f5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#tong-quan"
            className="font-serif text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d]"
          >
            Lưu Trữ Thời Trang Quốc Tế
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="#tong-quan"
              className="hover:text-stone-950 hover:underline decoration-stone-400 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tổng quan
            </a>
            <a
              href="#danh-muc"
              className="hover:text-stone-950 hover:underline decoration-stone-400 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Danh mục trang phục
            </a>
            <a
              href="#so-sanh"
              className="hover:text-stone-950 hover:underline decoration-stone-400 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bảng đối chiếu
            </a>
            <a
              href="#phan-loai"
              className="hover:text-stone-950 hover:underline decoration-stone-400 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kỹ nghệ chất liệu
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('so-sanh')}
              className="bg-[#7f1d1d] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d] whitespace-nowrap shrink-0 font-mono tabular-nums"
            >
              Đối chiếu ({compareIds.length}/4)
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section — Editorial Split + 4-Column Summary Strip */}
        <section id="tong-quan" className="border-b border-stone-300/80 py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
              {/* Left Editorial Copy */}
              <div className="flex flex-col justify-between lg:col-span-6 py-2">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
                    Lưu trữ trang phục quốc tế · 12 quốc gia
                  </p>
                  <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl leading-[1.12] [text-wrap:balance]">
                    Thời trang đặc trưng của các quốc gia
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-700">
                    Tuyển tập các mẫu quần áo và trang phục tiêu biểu từ Á sang Âu và Bắc Mỹ — phân loại rõ ràng theo kiểu dáng cắt may, trọng lượng thành phẩm, định lượng sợi dệt và quốc gia xuất xứ.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 pt-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('danh-muc')}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-stone-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d] whitespace-nowrap shrink-0"
                  >
                    <span>Khám phá bộ sưu tập</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('so-sanh')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-stone-800 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-[#7f1d1d] hover:decoration-[#7f1d1d] whitespace-nowrap shrink-0"
                  >
                    <span>Đối chiếu kiểu dáng &amp; trọng lượng</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Focal Photograph */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 overflow-hidden border border-stone-300 bg-stone-200 min-h-[280px]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_ATELIER_IMAGE}
                      alt="Không gian trưng bày các thiết kế thời trang may đo và trang phục di sản quốc tế"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="pattern-grid flex h-full w-full items-center justify-center p-8">
                      <GarmentSketch
                        silhouette="long-overcoat"
                        weightGrams={1340}
                        fabricGsm={520}
                        className="max-h-[240px] w-auto"
                      />
                    </div>
                  )}
                </div>
                <p className="mt-2.5 font-serif text-xs italic text-stone-500">
                  Hình 1 — Không gian trưng bày kỹ nghệ cắt may và phom dáng trang phục đương đại.
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Summary Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-2 border border-stone-300 bg-white lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-300">
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-stone-500">Quốc gia xuất xứ</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-stone-900 tabular-nums">
                  12 Quốc gia
                </p>
                <p className="mt-1 text-xs text-stone-600">Việt Nam, Pháp, Nhật Bản, Ý, Anh, Mỹ...</p>
              </div>
              <div className="p-5 sm:p-6 border-l border-stone-300 lg:border-l-0">
                <p className="text-xs font-medium text-stone-500">Biên độ trọng lượng</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-stone-900 tabular-nums">
                  420 g – 1.580 g
                </p>
                <p className="mt-1 text-xs text-stone-600">Từ lụa tơ tằm siêu nhẹ đến dạ Tweed dày</p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-stone-500">Kiểu dáng cắt may</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-stone-900 tabular-nums">
                  6 Phom chính
                </p>
                <p className="mt-1 text-xs text-stone-600">Ôm eo, dáng suông, xếp ly, hộp lửng</p>
              </div>
              <div className="p-5 sm:p-6 border-l border-stone-300 lg:border-l-0">
                <p className="text-xs font-medium text-stone-500">Định lượng chất liệu</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-stone-900 tabular-nums">
                  135 – 560 GSM
                </p>
                <p className="mt-1 text-xs text-stone-600">Lụa tơ tằm, Cashmere, Selvedge Denim, Len</p>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog & Filter Workspace */}
        <section id="danh-muc" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 border-b border-stone-300 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
                  Tra cứu bộ sưu tập
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                  Danh mục quần áo thời trang quốc tế
                </h2>
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex items-center border border-stone-300 bg-[#ebe6df] p-1 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'cards'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dạng thẻ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'table'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Bảng tổng hợp</span>
                </button>
              </div>
            </div>

            {/* Interactive Filter Controls */}
            <div className="mt-6 space-y-4 border border-stone-300/90 bg-white p-5">
              {/* Row 1: Search + Category Tabs */}
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <label htmlFor="garment-search" className="sr-only">
                    Tìm theo tên trang phục, kiểu dáng, chất liệu hoặc quốc gia
                  </label>
                  <input
                    id="garment-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên trang phục, quốc gia, kiểu dáng..."
                    className="min-h-[42px] w-full border border-stone-300 bg-[#faf8f5] pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#7f1d1d] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="group"
                  aria-label="Lọc theo phân loại trang phục"
                  className="flex flex-wrap items-center gap-1 border border-stone-300 bg-[#ebe6df] p-1"
                >
                  {CATEGORY_FILTERS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setCategoryFilter(item.value)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        categoryFilter === item.value
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: Region, Country, Weight Bucket & Sort */}
              <div className="grid grid-cols-1 gap-3 border-t border-stone-200 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="region-filter"
                    className="mb-1 block text-[11px] font-medium text-stone-500"
                  >
                    Khu vực địa lý
                  </label>
                  <select
                    id="region-filter"
                    value={regionFilter}
                    onChange={(e) => setRegionFilter(e.target.value as 'all' | RegionName)}
                    className="min-h-[40px] w-full border border-stone-300 bg-white px-3 text-sm text-stone-800 focus:border-[#7f1d1d] focus:outline-none"
                  >
                    {REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region === 'all' ? 'Tất cả khu vực' : region}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="country-filter"
                    className="mb-1 block text-[11px] font-medium text-stone-500"
                  >
                    Quốc gia xuất xứ
                  </label>
                  <select
                    id="country-filter"
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                    className="min-h-[40px] w-full border border-stone-300 bg-white px-3 text-sm text-stone-800 focus:border-[#7f1d1d] focus:outline-none"
                  >
                    <option value="all">Tất cả quốc gia ({countriesList.length})</option>
                    {countriesList.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="weight-filter"
                    className="mb-1 block text-[11px] font-medium text-stone-500"
                  >
                    Phân khúc trọng lượng
                  </label>
                  <select
                    id="weight-filter"
                    value={weightBucket}
                    onChange={(e) => setWeightBucket(e.target.value as WeightBucket)}
                    className="min-h-[40px] w-full border border-stone-300 bg-white px-3 text-sm text-stone-800 focus:border-[#7f1d1d] focus:outline-none"
                  >
                    <option value="all">Tất cả trọng lượng</option>
                    <option value="light">Nhẹ · Dưới 650 g</option>
                    <option value="medium">Trung bình · 650 – 1.000 g</option>
                    <option value="heavy">Dày nặng · Trên 1.000 g</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sort-filter"
                    className="mb-1 block text-[11px] font-medium text-stone-500"
                  >
                    Sắp xếp danh sách
                  </label>
                  <select
                    id="sort-filter"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[40px] w-full border border-stone-300 bg-white px-3 text-sm text-stone-800 focus:border-[#7f1d1d] focus:outline-none"
                  >
                    <option value="default">Thứ tự lưu trữ gốc</option>
                    <option value="weight-asc">Trọng lượng: Nhẹ → Nặng</option>
                    <option value="weight-desc">Trọng lượng: Nặng → Nhẹ</option>
                    <option value="gsm-desc">Độ dày vải (GSM): Cao nhất</option>
                  </select>
                </div>
              </div>

              {/* Result Counter & Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-stone-600">
                <span className="font-mono tabular-nums">
                  Hiển thị {filteredGarments.length} / {FASHION_GARMENTS.length} mẫu trang phục
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 font-medium text-[#7f1d1d] hover:underline"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Đặt lại bộ lọc</span>
                  </button>
                )}
              </div>
            </div>

            {/* Catalog Output */}
            {filteredGarments.length === 0 ? (
              <div className="mt-8 border border-stone-300 bg-white p-12 text-center">
                <p className="font-serif text-xl text-stone-900">
                  Không tìm thấy mẫu trang phục phù hợp với bộ lọc hiện tại.
                </p>
                <p className="mt-2 text-sm text-stone-600">
                  Hãy thử thay đổi từ khóa tìm kiếm, khu vực hoặc mức trọng lượng.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Xem toàn bộ 12 mẫu trang phục</span>
                </button>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredGarments.map((garment) => (
                  <GarmentCard
                    key={garment.id}
                    garment={garment}
                    isSelectedForCompare={compareIds.includes(garment.id)}
                    onToggleCompare={handleToggleCompare}
                    onSelectDetail={setSelectedDetailGarment}
                    compareLimitReached={compareIds.length >= 4}
                  />
                ))}
              </div>
            ) : (
              /* Editorial Summary Table View */
              <div className="mt-8 overflow-x-auto border border-stone-300 bg-white">
                <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-300 bg-[#faf8f5] text-xs font-semibold tracking-wider uppercase text-stone-500">
                      <th className="px-4 py-3.5">Tên trang phục</th>
                      <th className="px-4 py-3.5">Quốc gia xuất xứ</th>
                      <th className="px-4 py-3.5">Kiểu dáng thiết kế</th>
                      <th className="px-4 py-3.5 text-right">Trọng lượng</th>
                      <th className="px-4 py-3.5">Chất liệu chính</th>
                      <th className="px-4 py-3.5 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {filteredGarments.map((garment) => {
                      const isSelected = compareIds.includes(garment.id);
                      const limitReached = compareIds.length >= 4;
                      return (
                        <tr
                          key={garment.id}
                          className="transition-colors hover:bg-[#faf8f5]"
                        >
                          <td className="px-4 py-3.5 align-top">
                            <button
                              type="button"
                              onClick={() => setSelectedDetailGarment(garment)}
                              className="text-left font-serif text-base font-semibold text-stone-900 hover:text-[#7f1d1d] hover:underline"
                            >
                              {garment.name}
                            </button>
                            <div className="font-mono text-[11px] text-stone-500">
                              {garment.archiveCode} · {garment.fitProfile}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 align-top font-medium text-stone-800 whitespace-nowrap">
                            {garment.country}
                            <span className="block text-xs font-normal text-stone-500">
                              {garment.region}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 align-top text-stone-700 max-w-xs">
                            {garment.designStyleTitle}
                          </td>
                          <td className="px-4 py-3.5 align-top text-right font-mono font-semibold text-stone-900 tabular-nums whitespace-nowrap">
                            {garment.weightDisplay}
                            <span className="block text-[11px] font-normal text-stone-500">
                              {garment.fabricGsm} GSM
                            </span>
                          </td>
                          <td className="px-4 py-3.5 align-top text-xs text-stone-700 max-w-[200px]">
                            {garment.primaryMaterial}
                          </td>
                          <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedDetailGarment(garment)}
                                className="px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-950 underline decoration-stone-300 underline-offset-4"
                              >
                                Chi tiết
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleCompare(garment.id)}
                                disabled={!isSelected && limitReached}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border ${
                                  isSelected
                                    ? 'border-[#7f1d1d] bg-[#7f1d1d] text-white'
                                    : limitReached
                                      ? 'border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed'
                                      : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                                }`}
                              >
                                {isSelected ? (
                                  <>
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                    <span>Đã chọn</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="h-3 w-3" aria-hidden="true" />
                                    <span>Đối chiếu</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <GarmentComparisonMatrix
          selectedIds={compareIds}
          onRemoveGarment={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
          onAddGarment={handleAddCompare}
          onClearAll={() => setCompareIds([])}
          onInspectGarment={setSelectedDetailGarment}
        />

        {/* Editorial Craftsmanship & Typology Section */}
        <section id="phan-loai" className="border-t border-stone-300/80 py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
                Ngôn ngữ phom dáng &amp; trọng lượng vải
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                Kỹ nghệ cắt may và chất liệu qua từng vùng khí hậu
              </h2>
              <p className="mt-3 text-base leading-relaxed text-stone-700">
                Trọng lượng và kiểu dáng của mỗi loại trang phục gắn liền với điều kiện nhiệt độ, độ ẩm và truyền thống thủ công của quốc gia sản sinh ra nó.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="border border-stone-300 bg-white p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  01. Ba nhóm trọng lượng trang phục phổ biến
                </h3>
                <dl className="mt-6 divide-y divide-stone-200 text-sm">
                  <div className="pb-4">
                    <dt className="font-semibold text-stone-900">
                      Nhóm siêu nhẹ &amp; thoáng khí (400 – 650 g)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Tiêu biểu là <strong className="font-medium text-stone-800">Áo dài lụa Việt Nam</strong> (420 g),{' '}
                      <strong className="font-medium text-stone-800">Hanbok cách tân Hàn Quốc</strong> (540 g) và{' '}
                      <strong className="font-medium text-stone-800">Đầm xếp tầng Tây Ban Nha</strong> (610 g). Phù hợp khí hậu nhiệt đới và ôn đới ấm, ưu tiên độ bay tự nhiên.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-semibold text-stone-900">
                      Nhóm cân bằng cấu trúc (680 – 1.000 g)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Gồm <strong className="font-medium text-stone-800">Blazer Parisian</strong> (790 g),{' '}
                      <strong className="font-medium text-stone-800">Áo len Aran Ireland</strong> (860 g),{' '}
                      <strong className="font-medium text-stone-800">Haori Denim Nhật Bản</strong> (920 g) và{' '}
                      <strong className="font-medium text-stone-800">Denim Type III Mỹ</strong> (980 g). Giữ phom đứng rõ rệt cho mặc thường ngày hoặc công sở.
                    </dd>
                  </div>
                  <div className="pt-4">
                    <dt className="font-semibold text-stone-900">
                      Nhóm áo choàng &amp; may đo mùa lạnh (trên 1.100 g)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Bao gồm <strong className="font-medium text-stone-800">Áo choàng tối giản Thụy Điển</strong> (1.180 g),{' '}
                      <strong className="font-medium text-stone-800">Măng tô Cashmere Milan</strong> (1.340 g) và{' '}
                      <strong className="font-medium text-stone-800">Suit Harris Tweed Anh</strong> (1.580 g), sử dụng mật độ sợi 440–520 GSM để cản gió rét.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-stone-300 bg-white p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  02. Đặc trưng kiểu dáng theo trường phái
                </h3>
                <dl className="mt-6 divide-y divide-stone-200 text-sm">
                  <div className="pb-4">
                    <dt className="font-semibold text-stone-900">
                      Cấu trúc giải phẫu &amp; chiết eo (Pháp – Anh – Ý)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Chú trọng vào đường dựng vai, ve áo nhọn hoặc ve lật mềm, kỹ thuật canh tóc (canvas) và tỷ lệ eo giúp định hình vóc dáng trang trọng.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-semibold text-stone-900">
                      Phom phẳng không gian &amp; tà rủ (Nhật Bản – Việt Nam – Ấn Độ)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Đề cao dòng chảy của tấm vải nguyên bản: từ độ ôm thanh thoát của tà áo dài raglan, nếp xếp ly kiến trúc của Haori đến nghệ thuật quấn lụa Sari không cắt vụn.
                    </dd>
                  </div>
                  <div className="pt-4">
                    <dt className="font-semibold text-stone-900">
                      Tính công năng &amp; tối giản hình học (Mỹ – Đức – Thụy Điển)
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-stone-600">
                      Đặt độ bền và công thái học lên hàng đầu với đường may kép tán đinh trên vải denim thô, khóa ép nhiệt chống thấm và nẹp khuy ẩn tinh gọn.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-stone-300 bg-[#ebe6df] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-base font-semibold text-stone-900">
              Lưu Trữ Thời Trang Quốc Tế
            </p>
            <p className="mt-1 text-xs text-stone-600">
              Danh mục tham khảo kiểu dáng, trọng lượng và xuất xứ trang phục từ 12 quốc gia.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-700">
            <a href="#tong-quan" className="hover:text-stone-950 hover:underline">
              Tổng quan
            </a>
            <a href="#danh-muc" className="hover:text-stone-950 hover:underline">
              Danh mục
            </a>
            <a href="#so-sanh" className="hover:text-stone-950 hover:underline">
              Đối chiếu
            </a>
            <a href="#phan-loai" className="hover:text-stone-950 hover:underline">
              Chất liệu
            </a>
          </div>
        </div>
      </footer>

      {/* Detail Inspection Modal */}
      <GarmentDetailModal
        garment={selectedDetailGarment}
        onClose={() => setSelectedDetailGarment(null)}
        isSelectedForCompare={
          selectedDetailGarment ? compareIds.includes(selectedDetailGarment.id) : false
        }
        onToggleCompare={handleToggleCompare}
        compareLimitReached={compareIds.length >= 4}
      />
    </div>
  );
}
