import React, { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Users,
  BookOpen,
  MessageSquare,
  Compass,
  Network,
} from 'lucide-react';
import type { CareerDetailTab } from './CareerMapDetailView';
import { CAREER_CATEGORIES, CAREER_CATEGORY_MAP } from './careerMapConfig';
import {
  buildCareerMapSnapshot,
  INITIAL_CAREER_MAP_FILTERS,
  type CareerMapFilters,
} from './careerMapData';

interface CareerMapViewProps {
  filters: CareerMapFilters;
  onFiltersChange: (next: CareerMapFilters) => void;
  selectedCategoryId: string;
  onSelectCategoryId: (categoryId: string) => void;
  onOpenDetail: (categoryId: string, initialTab?: CareerDetailTab) => void;
  onBackToHome: () => void;
}

// 9개 노드를 중앙 노드(한국외국어대학교 중국학대학) 주변에 겹치지 않도록 배치
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  'global-business': { x: 155, y: 82 },
  'marketing-branding': { x: 645, y: 82 },
  'it-pm': { x: 130, y: 215 },
  'finance-consulting': { x: 670, y: 215 },
  'public-sector': { x: 145, y: 350 },
  'language-diplomacy': { x: 655, y: 350 },
  'tech-data': { x: 205, y: 472 },
  academia: { x: 595, y: 472 },
  others: { x: 400, y: 505 },
};

const CENTER_NODE = { x: 400, y: 270 };

export default function CareerMapView({
  filters,
  onFiltersChange,
  selectedCategoryId,
  onSelectCategoryId,
  onOpenDetail,
  onBackToHome,
}: CareerMapViewProps) {
  const [viewMode, setViewMode] = useState<'map' | 'list'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'map'
  );
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string | null>(
    null
  );
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [listSort, setListSort] = useState<
    'countDesc' | 'countAsc' | 'nameAsc'
  >('countDesc');

  const snapshot = useMemo(() => buildCareerMapSnapshot(filters), [filters]);

  const activeCategoryMetric = useMemo(
    () =>
      snapshot.categoryMetrics.find(
        (m) => m.config.categoryId === selectedCategoryId
      ) || snapshot.categoryMetrics[0],
    [snapshot.categoryMetrics, selectedCategoryId]
  );

  const sortedListMetrics = useMemo(() => {
    const list = [...snapshot.categoryMetrics];
    if (listSort === 'countDesc') {
      return list.sort((a, b) => b.alumniCount - a.alumniCount);
    }
    if (listSort === 'countAsc') {
      return list.sort((a, b) => a.alumniCount - b.alumniCount);
    }
    return list.sort((a, b) =>
      a.config.name.localeCompare(b.config.name, 'ko')
    );
  }, [snapshot.categoryMetrics, listSort]);

  const activeFilterTags = useMemo(() => {
    const tags: { key: string; label: string; onRemove: () => void }[] = [];

    filters.departments.forEach((v) =>
      tags.push({
        key: `dept-${v}`,
        label: `학과: ${v}`,
        onRemove: () =>
          onFiltersChange({
            ...filters,
            departments: filters.departments.filter((d) => d !== v),
          }),
      })
    );
    filters.studentIds.forEach((v) =>
      tags.push({
        key: `sid-${v}`,
        label: `학번: ${v}`,
        onRemove: () =>
          onFiltersChange({
            ...filters,
            studentIds: filters.studentIds.filter((s) => s !== v),
          }),
      })
    );
    filters.categoryIds.forEach((v) => {
      const cat = CAREER_CATEGORY_MAP[v];
      tags.push({
        key: `cat-${v}`,
        label: `직무: ${cat?.name || v}`,
        onRemove: () =>
          onFiltersChange({
            ...filters,
            categoryIds: filters.categoryIds.filter((c) => c !== v),
          }),
      });
    });
    filters.industries.forEach((v) =>
      tags.push({
        key: `ind-${v}`,
        label: `산업: ${v}`,
        onRemove: () =>
          onFiltersChange({
            ...filters,
            industries: filters.industries.filter((i) => i !== v),
          }),
      })
    );
    filters.doubleMajors.forEach((v) =>
      tags.push({
        key: `dm-${v}`,
        label: `이중·부전공: ${v}`,
        onRemove: () =>
          onFiltersChange({
            ...filters,
            doubleMajors: filters.doubleMajors.filter((d) => d !== v),
          }),
      })
    );
    if (filters.hasOverseasExp) {
      tags.push({
        key: 'overseas',
        label: '해외 경험 있음',
        onRemove: () => onFiltersChange({ ...filters, hasOverseasExp: false }),
      });
    }
    if (filters.hasInternExp) {
      tags.push({
        key: 'intern',
        label: '인턴 경험 있음',
        onRemove: () => onFiltersChange({ ...filters, hasInternExp: false }),
      });
    }

    return tags;
  }, [filters, onFiltersChange]);

  const toggleArrayFilter = (
    key:
      | 'departments'
      | 'studentIds'
      | 'categoryIds'
      | 'industries'
      | 'doubleMajors',
    value: string
  ) => {
    const exists = filters[key].includes(value);
    onFiltersChange({
      ...filters,
      [key]: exists
        ? filters[key].filter((v) => v !== value)
        : [...filters[key], value],
    });
  };

  const ActivePreviewIcon = activeCategoryMetric.config.icon;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#18181B]">
      <div
        style={{ maxWidth: '920px' }}
        className="mx-auto px-6 sm:px-8 pt-6 pb-24"
      >
        {/* 1-2. 페이지 상단 디자인 */}
        <header className="pb-7 border-b border-[#E4E4E7]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11.5px] font-semibold tracking-[0.08em] text-[#71717A] uppercase">
                CAREER EXPLORER
              </div>
              <h1 className="mt-1 text-[34px] sm:text-[36px] font-bold tracking-[-0.03em] leading-[1.15] text-[#18181B]">
                Career Map<span className="text-[#254EDB]">.</span>
              </h1>
              <p className="mt-3 text-[17px] font-semibold tracking-[-0.015em] text-[#18181B]">
                하나의 전공, 수많은 가능성.
              </p>
              <p className="mt-1 text-[13.5px] text-[#71717A]">
                먼저 길을 걸어간 선배들의 커리어를 발견해 보세요.
              </p>
            </div>

            <div className="hidden sm:flex w-10 h-10 rounded-[10px] border border-[#E4E4E7] items-center justify-center text-[#254EDB]">
              <Network className="w-5 h-5" />
            </div>
          </div>

          {/* 1-3. 전체 커리어 현황 */}
          <div className="mt-7 pt-6 border-t border-[#F4F4F5] grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-0 sm:divide-x sm:divide-[#E4E4E7]">
            <div className="sm:pr-7">
              <div className="text-[12px] font-medium text-[#71717A]">
                등록 동문
              </div>
              <div className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[#18181B]">
                {snapshot.totalAlumniCount}명
              </div>
            </div>
            <div className="sm:px-7">
              <div className="text-[12px] font-medium text-[#71717A]">
                진출 분야
              </div>
              <div className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[#18181B]">
                {snapshot.activeFieldCount}개
              </div>
            </div>
            <div className="sm:px-7">
              <div className="text-[12px] font-medium text-[#71717A]">
                진출 산업
              </div>
              <div className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[#18181B]">
                {snapshot.totalIndustryCount}개
              </div>
            </div>
            <div className="sm:pl-7">
              <div className="text-[12px] font-medium text-[#71717A]">
                커리어 여정
              </div>
              <div className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[#18181B]">
                {snapshot.totalPublicJourneyCount}개
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11.5px] text-[#71717A]">
            readme.에 등록된 공개 동문 프로필 기준 · 일부 직무는 서비스 시연을
            위한 예시 사례를 포함하고 있습니다.
          </p>
        </header>

        {/* 1-4. 검색창 및 다중 필터 */}
        <section className="py-5 border-b border-[#E4E4E7] space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) =>
                  onFiltersChange({ ...filters, query: e.target.value })
                }
                placeholder="관심 직무, 산업, 기업 또는 선배를 검색해 보세요."
                className="w-full h-10 pl-10 pr-9 rounded-[8px] border border-[#E4E4E7] focus:border-[#254EDB] bg-[#FFFFFF] text-[13.5px] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => onFiltersChange({ ...filters, query: '' })}
                  aria-label="검색어 지우기"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#18181B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterDrawerOpen((v) => !v)}
                className={`h-10 px-3.5 rounded-[8px] border text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors ${
                  filterDrawerOpen || activeFilterTags.length > 0
                    ? 'border-[#254EDB] bg-[#EEF2FF] text-[#254EDB]'
                    : 'border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#FAFAFA] text-[#3F3F46]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>상세 필터</span>
                {activeFilterTags.length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#254EDB] text-[#FFFFFF] text-[11px] font-bold">
                    {activeFilterTags.length}
                  </span>
                )}
              </button>

              {(activeFilterTags.length > 0 || filters.query) && (
                <button
                  type="button"
                  onClick={() => onFiltersChange(INITIAL_CAREER_MAP_FILTERS)}
                  className="h-10 px-3 rounded-[8px] border border-[#E4E4E7] hover:bg-[#FAFAFA] text-[12.5px] font-medium text-[#71717A] hover:text-[#18181B] inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>필터 초기화</span>
                </button>
              )}
            </div>
          </div>

          {/* 상세 필터 패널 */}
          {filterDrawerOpen && (
            <div className="p-4 rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFA] space-y-4">
              <div>
                <div className="text-[11.5px] font-semibold text-[#71717A] mb-1.5">
                  직무 분야
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CAREER_CATEGORIES.map((cat) => {
                    const active = filters.categoryIds.includes(cat.categoryId);
                    return (
                      <button
                        key={cat.categoryId}
                        type="button"
                        onClick={() =>
                          toggleArrayFilter('categoryIds', cat.categoryId)
                        }
                        className={`h-7 px-2.5 rounded-[6px] border text-[12px] font-medium transition-colors ${
                          active
                            ? 'border-[#254EDB] bg-[#254EDB] text-[#FFFFFF]'
                            : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46] hover:border-[#A1A1AA]'
                        }`}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#71717A] mb-1.5">
                    소속 학과
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {snapshot.filterOptions.departments.map((dept) => {
                      const active = filters.departments.includes(dept);
                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => toggleArrayFilter('departments', dept)}
                          className={`px-2 py-1 rounded text-[11.5px] border ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-[#FFFFFF]'
                              : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                          }`}
                        >
                          {dept}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[11.5px] font-semibold text-[#71717A] mb-1.5">
                    학번
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {snapshot.filterOptions.studentIds.map((sid) => {
                      const active = filters.studentIds.includes(sid);
                      return (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => toggleArrayFilter('studentIds', sid)}
                          className={`px-2 py-1 rounded text-[11.5px] border ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-[#FFFFFF]'
                              : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                          }`}
                        >
                          {sid}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[11.5px] font-semibold text-[#71717A] mb-1.5">
                    산업
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {snapshot.filterOptions.industries.map((ind) => {
                      const active = filters.industries.includes(ind);
                      return (
                        <button
                          key={ind}
                          type="button"
                          onClick={() => toggleArrayFilter('industries', ind)}
                          className={`px-2 py-1 rounded text-[11.5px] border ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-[#FFFFFF]'
                              : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                          }`}
                        >
                          {ind}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[11.5px] font-semibold text-[#71717A] mb-1.5">
                    경험 및 전공 이수
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onFiltersChange({
                          ...filters,
                          hasOverseasExp: !filters.hasOverseasExp,
                        })
                      }
                      className={`px-2 py-1 rounded text-[11.5px] border ${
                        filters.hasOverseasExp
                          ? 'border-[#254EDB] bg-[#254EDB] text-[#FFFFFF]'
                          : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                      }`}
                    >
                      해외 경험
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onFiltersChange({
                          ...filters,
                          hasInternExp: !filters.hasInternExp,
                        })
                      }
                      className={`px-2 py-1 rounded text-[11.5px] border ${
                        filters.hasInternExp
                          ? 'border-[#254EDB] bg-[#254EDB] text-[#FFFFFF]'
                          : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                      }`}
                    >
                      인턴 경험
                    </button>
                    {snapshot.filterOptions.doubleMajors.map((dm) => {
                      const active = filters.doubleMajors.includes(dm);
                      return (
                        <button
                          key={dm}
                          type="button"
                          onClick={() => toggleArrayFilter('doubleMajors', dm)}
                          className={`px-2 py-1 rounded text-[11.5px] border ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-[#FFFFFF]'
                              : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46]'
                          }`}
                        >
                          {dm}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 선택된 필터 태그 목록 */}
          {activeFilterTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {activeFilterTags.map((tag) => (
                <span
                  key={tag.key}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4F4F5] text-[12px] font-medium text-[#18181B]"
                >
                  <span>{tag.label}</span>
                  <button
                    type="button"
                    onClick={tag.onRemove}
                    aria-label={`${tag.label} 삭제`}
                    className="text-[#71717A] hover:text-[#18181B]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* 1-7. 상단 우측 지도 보기 / 목록 보기 전환 헤더 */}
        <section className="pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[17px] font-bold text-[#18181B]">
                동문 커리어 지도
              </h2>
              <span className="text-[12.5px] text-[#71717A]">
                검색·필터 결과 {snapshot.filteredAlumni.length}명 (예시 포함)
              </span>
            </div>

            <div className="inline-flex rounded-[8px] border border-[#E4E4E7] p-0.5 bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-3 py-1 rounded-[6px] text-[12.5px] font-semibold transition-colors ${
                  viewMode === 'map'
                    ? 'bg-[#FFFFFF] text-[#18181B] shadow-2xs'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                지도 보기
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded-[6px] text-[12.5px] font-semibold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#FFFFFF] text-[#18181B] shadow-2xs'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                목록 보기
              </button>
            </div>
          </div>

          {viewMode === 'map' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 왼쪽 7컬럼: 인터랙티브 SVG 네트워크 지도 */}
              <div className="lg:col-span-7 border border-[#E4E4E7] rounded-[12px] bg-[#FFFFFF] p-3 sm:p-4">
                <div className="relative w-full aspect-[800/575] select-none">
                  <svg
                    viewBox="0 0 800 575"
                    className="w-full h-full overflow-visible"
                    role="img"
                    aria-label="한국외국어대학교 중국학대학 동문 커리어 네트워크 지도"
                  >
                    {snapshot.categoryMetrics.map((metric) => {
                      const cid = metric.config.categoryId;
                      const pos = NODE_POSITIONS[cid];
                      if (!pos) return null;

                      const isSelected = selectedCategoryId === cid;
                      const isHovered = hoveredCategoryId === cid;
                      const isHighlighted = isSelected || isHovered;

                      const controlX = (CENTER_NODE.x + pos.x) / 2;
                      const controlY = CENTER_NODE.y;
                      const pathD = `M ${CENTER_NODE.x} ${CENTER_NODE.y} Q ${controlX} ${controlY}, ${pos.x} ${pos.y}`;

                      return (
                        <path
                          key={`edge-${cid}`}
                          d={pathD}
                          fill="none"
                          stroke={
                            isHighlighted ? metric.config.color : '#D4D4D8'
                          }
                          strokeWidth={isSelected ? 2.6 : isHovered ? 2.2 : 1.4}
                          strokeOpacity={
                            isHighlighted ? 1 : selectedCategoryId ? 0.55 : 0.85
                          }
                          className="transition-all duration-200"
                        />
                      );
                    })}
                  </svg>

                  {/* 중앙 노드 */}
                  <div
                    style={{
                      left: `${(CENTER_NODE.x / 800) * 100}%`,
                      top: `${(CENTER_NODE.y / 575) * 100}%`,
                    }}
                    className="-translate-x-1/2 -translate-y-1/2 absolute z-10 w-[168px] sm:w-[196px] py-3.5 px-3 rounded-[14px] bg-[#254EDB] text-[#FFFFFF] text-center shadow-xs pointer-events-none"
                  >
                    <div className="text-[11px] sm:text-[12px] font-medium text-white/90">
                      한국외국어대학교
                    </div>
                    <div className="mt-0.5 text-[17px] sm:text-[20px] font-bold tracking-[-0.02em]">
                      중국학대학
                    </div>
                    <div className="mt-1 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.06em] text-white/80 uppercase">
                      YOUR STARTING POINT
                    </div>
                  </div>

                  {/* 9개 직무 노드 */}
                  {snapshot.categoryMetrics.map((metric) => {
                    const { config, alumniCount } = metric;
                    const pos = NODE_POSITIONS[config.categoryId];
                    if (!pos) return null;

                    const Icon = config.icon;
                    const isSelected = selectedCategoryId === config.categoryId;
                    const isHovered = hoveredCategoryId === config.categoryId;
                    const isDimmed =
                      !isSelected && !isHovered && Boolean(selectedCategoryId);

                    return (
                      <button
                        key={config.categoryId}
                        type="button"
                        onClick={() => onSelectCategoryId(config.categoryId)}
                        onMouseEnter={() =>
                          setHoveredCategoryId(config.categoryId)
                        }
                        onMouseLeave={() => setHoveredCategoryId(null)}
                        onFocus={() => setHoveredCategoryId(config.categoryId)}
                        onBlur={() => setHoveredCategoryId(null)}
                        aria-pressed={isSelected}
                        aria-label={`${config.name} 등록 동문 ${alumniCount}명`}
                        style={{
                          left: `${(pos.x / 800) * 100}%`,
                          top: `${(pos.y / 575) * 100}%`,
                          backgroundColor: config.backgroundColor,
                          borderColor:
                            isSelected || isHovered
                              ? config.color
                              : `${config.color}33`,
                        }}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute z-10 w-[132px] sm:w-[158px] py-2.5 sm:py-3 px-2.5 rounded-[12px] border text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#254EDB]/40 ${
                          isSelected
                            ? 'border-2 scale-[1.03] shadow-xs'
                            : isHovered
                            ? 'scale-[1.03]'
                            : isDimmed
                            ? 'opacity-65 hover:opacity-100'
                            : ''
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1.5">
                          <Icon
                            style={{ color: config.color }}
                            className="w-3.5 h-3.5 shrink-0"
                            strokeWidth={2}
                          />
                          <span
                            style={{ color: config.color }}
                            className="text-[12px] sm:text-[13.5px] font-bold tracking-[-0.01em] truncate"
                          >
                            {config.name}
                          </span>
                        </div>
                        <div className="mt-1 text-[16px] sm:text-[19px] font-bold text-[#18181B]">
                          {alumniCount}명
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 하단 직무 빠른 선택 칩 */}
                <div className="mt-3 pt-3 border-t border-[#F4F4F5]">
                  <div className="text-[11.5px] text-[#71717A] mb-2">
                    아래 직무를 선택하면 지도와 상세 정보가 변경됩니다.
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CAREER_CATEGORIES.map((cat) => {
                      const active = selectedCategoryId === cat.categoryId;
                      return (
                        <button
                          key={cat.categoryId}
                          type="button"
                          onClick={() => onSelectCategoryId(cat.categoryId)}
                          className={`px-2.5 py-1 rounded-full text-[12px] font-medium border transition-colors ${
                            active
                              ? 'bg-[#18181B] text-[#FFFFFF] border-[#18181B]'
                              : 'bg-[#FFFFFF] text-[#3F3F46] border-[#E4E4E7] hover:border-[#A1A1AA]'
                          }`}
                        >
                          {cat.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 오른쪽 5컬럼: 선택한 직무 상세 미리보기 */}
              <aside className="lg:col-span-5 border border-[#E4E4E7] rounded-[12px] bg-[#FFFFFF] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#F4F4F5]">
                  <div className="flex items-start gap-3">
                    <div
                      style={{
                        backgroundColor:
                          activeCategoryMetric.config.backgroundColor,
                        color: activeCategoryMetric.config.color,
                      }}
                      className="w-10 h-10 rounded-[9px] flex items-center justify-center shrink-0"
                    >
                      <ActivePreviewIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
                        {activeCategoryMetric.config.englishName}
                      </div>
                      <h3 className="text-[20px] font-bold text-[#18181B]">
                        {activeCategoryMetric.config.name}
                      </h3>
                    </div>
                  </div>

                  <div
                    style={{ color: activeCategoryMetric.config.color }}
                    className="text-[18px] font-bold shrink-0"
                  >
                    {activeCategoryMetric.alumniCount}명
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.65] text-[#3F3F46]">
                  {activeCategoryMetric.config.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F4F4F5]">
                  <div className="text-[12px] font-bold text-[#18181B] mb-2">
                    주요 세부 직무
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[13px] text-[#3F3F46]">
                    {activeCategoryMetric.config.subRoles.map((sr) => (
                      <span key={sr.id}>{sr.name}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F4F4F5]">
                  <div className="text-[12px] font-bold text-[#18181B] mb-2">
                    주요 진출 산업
                  </div>
                  {activeCategoryMetric.industries.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {activeCategoryMetric.industries.map((ind) => (
                        <span
                          key={ind}
                          className="px-2.5 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[12px] text-[#3F3F46]"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[12.5px] text-[#71717A]">
                      등록된 공개 산업 정보 집계 중
                    </span>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E4E4E7] divide-y divide-[#F4F4F5]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDetail(
                        activeCategoryMetric.config.categoryId,
                        'mentors'
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-[13px] text-[#18181B] hover:text-[#254EDB]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#71717A]" />
                      <span>
                        이 분야의 선배 찾아보기 (
                        {activeCategoryMetric.alumniCount}명)
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#71717A]" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenDetail(
                        activeCategoryMetric.config.categoryId,
                        'journey'
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-[13px] text-[#18181B] hover:text-[#254EDB]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Compass className="w-4 h-4 text-[#71717A]" />
                      <span>
                        선배들의 커리어 여정 (
                        {activeCategoryMetric.journeyCount}건)
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#71717A]" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenDetail(activeCategoryMetric.config.categoryId, 'qa')
                    }
                    className="w-full py-2.5 flex items-center justify-between text-[13px] text-[#18181B] hover:text-[#254EDB]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#71717A]" />
                      <span>
                        관련 질문과 답변 ({activeCategoryMetric.qaCount}건)
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#71717A]" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenDetail(
                        activeCategoryMetric.config.categoryId,
                        'archive'
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-[13px] text-[#18181B] hover:text-[#254EDB]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#71717A]" />
                      <span>
                        관련 멘토링 및 특강 ({activeCategoryMetric.archiveCount}
                        건)
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#71717A]" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail(
                      activeCategoryMetric.config.categoryId,
                      'intro'
                    )
                  }
                  className="mt-5 w-full h-10 rounded-[8px] bg-[#254EDB] hover:bg-[#1D3FB8] text-[#FFFFFF] text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>직무 자세히 보기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </aside>
            </div>
          ) : (
            /* 목록 보기 */
            <div className="border border-[#E4E4E7] rounded-[12px] bg-[#FFFFFF] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                <span className="text-[12px] text-[#71717A]">
                  단일 대표 직무 기준 집계 (시연용 예시 데이터 포함 · 복수 직무
                  등록 시 합계 비율 100% 초과 가능)
                </span>

                <div className="flex items-center gap-1.5 text-[12px]">
                  {[
                    { id: 'countDesc', label: '등록 동문 수가 많은 순' },
                    { id: 'countAsc', label: '등록 동문 수가 적은 순' },
                    { id: 'nameAsc', label: '직무명 순' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setListSort(opt.id as typeof listSort)}
                      className={`px-2.5 py-1 rounded-[6px] transition-colors ${
                        listSort === opt.id
                          ? 'bg-[#18181B] text-[#FFFFFF] font-semibold'
                          : 'text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E4E4E7]">
                {sortedListMetrics.map((metric) => {
                  const { config, alumniCount, percentageOfFiltered } = metric;
                  const Icon = config.icon;
                  const isSelected = selectedCategoryId === config.categoryId;

                  return (
                    <div
                      key={config.categoryId}
                      onClick={() => onSelectCategoryId(config.categoryId)}
                      className={`py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#FAFAFA]/70' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-[200px]">
                        <div
                          style={{
                            backgroundColor: config.backgroundColor,
                            color: config.color,
                          }}
                          className="w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0"
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <div className="text-[14.5px] font-bold text-[#18181B]">
                            {config.name}
                          </div>
                          <div className="text-[11px] text-[#71717A]">
                            {config.englishName}
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 flex items-center gap-3">
                        <div className="flex-1 h-2.5 rounded-full bg-[#F4F4F5] overflow-hidden">
                          <div
                            style={{
                              width: `${Math.max(
                                alumniCount > 0 ? 6 : 0,
                                percentageOfFiltered
                              )}%`,
                              backgroundColor: config.color,
                            }}
                            className="h-full rounded-full transition-all duration-300"
                          />
                        </div>
                        <div className="w-24 text-right shrink-0">
                          <span className="text-[14px] font-bold text-[#18181B]">
                            {alumniCount}명
                          </span>
                          <span className="ml-1.5 text-[12px] text-[#71717A]">
                            ({percentageOfFiltered}%)
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCategoryId(config.categoryId);
                          onOpenDetail(config.categoryId, 'intro');
                        }}
                        className="h-8 px-3 rounded-[7px] border border-[#D4D4D8] hover:border-[#254EDB] hover:text-[#254EDB] text-[12.5px] font-medium text-[#18181B] inline-flex items-center justify-center gap-1 shrink-0"
                      >
                        <span>상세 보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
