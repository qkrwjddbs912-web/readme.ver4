import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  MessageSquarePlus,
  UserCheck,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  Calendar,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import type { ExtendedCareerProfile } from '../profile/profileTypes';
import type { VerifiedSourceItem } from '../ask/askTypes';
import {
  CAREER_CATEGORY_MAP,
  CAREER_CATEGORIES,
  resolveCategoryIdFromJobName,
} from './careerMapConfig';
import {
  buildCareerMapSnapshot,
  aggregateCompetencyMentions,
  INITIAL_CAREER_MAP_FILTERS,
  type CareerMapFilters,
} from './careerMapData';

export type CareerDetailTab =
  | 'intro'
  | 'mentors'
  | 'journey'
  | 'qa'
  | 'archive'
  | 'guide';

interface CareerMapDetailViewProps {
  categoryId: string;
  initialTab?: CareerDetailTab;
  preservedFilters?: CareerMapFilters;
  onBackToMap: () => void;
  onSelectCategory: (nextCategoryId: string) => void;
  onOpenMentorProfile: (mentorId: string) => void;
  onAskMentorDirectly: (
    mentor: ExtendedCareerProfile,
    prefillQuestion?: string
  ) => void;
  onOpenDirectQuestion: (prefillQuestion?: string) => void;
  onNavigateSource: (source: VerifiedSourceItem) => void;
  onAskReadmeWithPrompt: (promptText: string, categoryName: string) => void;
}

const TABS: { id: CareerDetailTab; label: string }[] = [
  { id: 'intro', label: '직무 소개' },
  { id: 'mentors', label: '관련 선배' },
  { id: 'journey', label: '커리어 여정' },
  { id: 'qa', label: '질문·답변' },
  { id: 'archive', label: '아카이브' },
  { id: 'guide', label: '준비 가이드' },
];

export default function CareerMapDetailView({
  categoryId,
  initialTab = 'intro',
  preservedFilters = INITIAL_CAREER_MAP_FILTERS,
  onBackToMap,
  onOpenMentorProfile,
  onAskMentorDirectly,
  onOpenDirectQuestion,
  onNavigateSource,
  onAskReadmeWithPrompt,
}: CareerMapDetailViewProps) {
  const config = CAREER_CATEGORY_MAP[categoryId] || CAREER_CATEGORIES[0];
  const IconComponent = config.icon;

  const [activeTab, setActiveTab] = useState<CareerDetailTab>(initialTab);
  const [selectedSubRoleId, setSelectedSubRoleId] = useState<string | null>(
    null
  );
  const [mentorSort, setMentorSort] = useState<
    'recent' | 'answers' | 'studentId'
  >('recent');
  const [qaSort, setQaSort] = useState<'recent' | 'helpful' | 'answers'>(
    'recent'
  );

  const snapshot = useMemo(
    () => buildCareerMapSnapshot(preservedFilters),
    [preservedFilters]
  );

  const categoryAlumni = useMemo(() => {
    const base = snapshot.allAlumni.filter(
      (a) => a.categoryId === config.categoryId
    );
    if (!selectedSubRoleId) return base;
    const subRole = config.subRoles.find((s) => s.id === selectedSubRoleId);
    if (!subRole) return base;

    return base.filter((a) => {
      const text = [
        a.profile.currentJob || '',
        a.profile.headline || '',
        a.profile.jobDescription || '',
        ...(a.profile.expertiseKeywords || []),
      ]
        .join(' ')
        .toLowerCase();
      return subRole.keywords.some((kw) => text.includes(kw.toLowerCase()));
    });
  }, [snapshot.allAlumni, config, selectedSubRoleId]);

  const sortedAlumni = useMemo(() => {
    const list = [...categoryAlumni];
    if (mentorSort === 'studentId') {
      return list.sort((a, b) =>
        (a.profile.studentId || '').localeCompare(b.profile.studentId || '')
      );
    }
    if (mentorSort === 'answers') {
      return list.sort(
        (a, b) => b.publicJourneys.length - a.publicJourneys.length
      );
    }
    return list;
  }, [categoryAlumni, mentorSort]);

  const categoryDocs = useMemo(() => {
    const base = snapshot.publicDocs.filter(
      (d) => resolveCategoryIdFromJobName(d.jobCategory) === config.categoryId
    );
    if (!selectedSubRoleId) return base;
    const subRole = config.subRoles.find((s) => s.id === selectedSubRoleId);
    if (!subRole) return base;
    return base.filter((d) => {
      const text = `${d.title} ${d.fullText} ${d.tags.join(' ')}`.toLowerCase();
      return subRole.keywords.some((kw) => text.includes(kw.toLowerCase()));
    });
  }, [snapshot.publicDocs, config, selectedSubRoleId]);

  const qaDocs = useMemo(
    () => categoryDocs.filter((d) => d.sourceType === '선배 답변'),
    [categoryDocs]
  );

  const archiveDocs = useMemo(
    () =>
      categoryDocs.filter(
        (d) =>
          d.sourceType === '학과 멘토링' || d.sourceType === '동문·직무 특강'
      ),
    [categoryDocs]
  );

  const alumniWithJourneys = useMemo(
    () => categoryAlumni.filter((a) => a.publicJourneys.length > 0),
    [categoryAlumni]
  );

  const totalJourneyCount = useMemo(
    () =>
      alumniWithJourneys.reduce((sum, a) => sum + a.publicJourneys.length, 0),
    [alumniWithJourneys]
  );

  const activeIndustries = useMemo(
    () =>
      Array.from(
        new Set(
          snapshot.allAlumni
            .filter((a) => a.categoryId === config.categoryId)
            .map((a) => a.publicIndustryOnly)
            .filter(Boolean)
        )
      ),
    [snapshot.allAlumni, config.categoryId]
  );

  // 공개 프로필에 선배들이 실제 등록한 자격증 목록 집계
  const seniorRegisteredCerts = useMemo(() => {
    const items: { mentorName: string; studentId: string; summary: string }[] =
      [];
    for (const a of categoryAlumni) {
      const certText = a.profile.jobPreparation?.certificationsSummary?.trim();
      if (certText) {
        items.push({
          mentorName: a.profile.name,
          studentId: a.profile.studentId,
          summary: certText,
        });
      }
    }
    return items;
  }, [categoryAlumni]);

  const competencyStats = useMemo(
    () =>
      aggregateCompetencyMentions(
        config,
        snapshot.allAlumni,
        snapshot.publicDocs
      ),
    [config, snapshot.allAlumni, snapshot.publicDocs]
  );

  const maxCompetencyMention = useMemo(
    () => Math.max(1, ...Object.values(competencyStats.mentions)),
    [competencyStats.mentions]
  );

  const selectedSubRole =
    config.subRoles.find((s) => s.id === selectedSubRoleId) || null;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#18181B]">
      <div
        style={{ maxWidth: '920px' }}
        className="mx-auto px-6 sm:px-8 pt-6 pb-24"
      >
        {/* 상단 돌아가기 & 브레드크럼 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#E4E4E7]">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3F3F46] hover:text-[#18181B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>커리어 지도 돌아가기</span>
          </button>

          <div className="text-[12px] text-[#71717A]">
            커리어 지도 <span className="mx-1">/</span>{' '}
            <span className="font-medium text-[#18181B]">{config.name}</span>
          </div>
        </div>

        {/* 3-1. 상세 페이지 상단 */}
        <section className="pt-7 pb-6 border-b border-[#E4E4E7]">
          <div className="flex items-start gap-4">
            <div
              style={{
                backgroundColor: config.backgroundColor,
                color: config.color,
              }}
              className="w-12 h-12 rounded-[10px] flex items-center justify-center shrink-0 border border-black/5"
            >
              <IconComponent className="w-6 h-6" strokeWidth={1.9} />
            </div>

            <div className="min-w-0 flex-1">
              <div
                style={{ color: config.color }}
                className="text-[11.5px] font-bold tracking-[0.06em] uppercase"
              >
                {config.englishName}
              </div>
              <h1 className="mt-1 text-[28px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#18181B]">
                {config.name}
              </h1>
              <p className="mt-1.5 text-[14.5px] text-[#3F3F46]">
                {config.tagline}
              </p>
            </div>
          </div>

          {/* 4개 핵심 수치 (얇은 구분선 활용) */}
          <div className="mt-6 pt-5 border-t border-[#F4F4F5] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-[#E4E4E7]">
            <div className="sm:pr-6">
              <div className="text-[12px] text-[#71717A]">등록 선배</div>
              <div className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#18181B]">
                {categoryAlumni.length}명
              </div>
            </div>
            <div className="sm:px-6">
              <div className="text-[12px] text-[#71717A]">관련 질문·답변</div>
              <div className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#18181B]">
                {qaDocs.length}개
              </div>
            </div>
            <div className="sm:px-6">
              <div className="text-[12px] text-[#71717A]">관련 아카이브</div>
              <div className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#18181B]">
                {archiveDocs.length}개
              </div>
            </div>
            <div className="sm:pl-6">
              <div className="text-[12px] text-[#71717A]">공개 커리어 여정</div>
              <div className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#18181B]">
                {totalJourneyCount}개
              </div>
            </div>
          </div>

          {selectedSubRole && (
            <div className="mt-4 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[12.5px]">
              <span className="text-[#3F3F46]">
                세부 직무 필터 적용 중:{' '}
                <strong style={{ color: config.color }}>
                  {selectedSubRole.name}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedSubRoleId(null)}
                className="text-[#71717A] hover:text-[#18181B] underline"
              >
                세부 필터 해제
              </button>
            </div>
          )}
        </section>

        {/* 3-2. 직무 상세 페이지 6개 탭 (밑줄 + 굵은 텍스트, 모바일 가로 스크롤) */}
        <nav
          aria-label="직무 상세 탭"
          className="flex items-center gap-6 border-b border-[#E4E4E7] overflow-x-auto no-scrollbar"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 text-[14px] whitespace-nowrap border-b-2 transition-colors ${
                  isSelected
                    ? 'border-[#254EDB] font-bold text-[#18181B]'
                    : 'border-transparent font-medium text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* 탭 콘텐츠 영역 */}
        <div className="pt-8">
          {/* TAB 1: 직무 소개 */}
          {activeTab === 'intro' && (
            <div className="space-y-10">
              <section>
                <h2 className="text-[18px] font-bold text-[#18181B]">
                  어떤 일을 하나요?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#3F3F46]">
                  {config.description}
                </p>
              </section>

              <section className="pt-8 border-t border-[#E4E4E7]">
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <h2 className="text-[18px] font-bold text-[#18181B]">
                    세부 직무 살펴보기
                  </h2>
                  <span className="text-[12px] text-[#71717A]">
                    세부 직무를 클릭하면 해당 분야 선배·콘텐츠로 필터링됩니다
                  </span>
                </div>

                <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                  {config.subRoles.map((sr) => {
                    const isSubSelected = selectedSubRoleId === sr.id;
                    return (
                      <button
                        key={sr.id}
                        type="button"
                        onClick={() =>
                          setSelectedSubRoleId(isSubSelected ? null : sr.id)
                        }
                        className={`w-full py-4 px-2 text-left flex items-center justify-between gap-4 transition-colors ${
                          isSubSelected ? 'bg-[#FAFAFA]' : 'hover:bg-[#FAFAFA]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[15px] font-bold text-[#18181B]">
                              {sr.name}
                            </span>
                            {isSubSelected && (
                              <span
                                style={{
                                  backgroundColor: config.backgroundColor,
                                  color: config.color,
                                }}
                                className="px-2 py-0.5 rounded text-[11px] font-semibold"
                              >
                                선택됨
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-[#71717A] mt-0.5">
                            {sr.englishName}
                          </div>
                          <p className="mt-1.5 text-[13.5px] text-[#3F3F46]">
                            {sr.description}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#71717A] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="pt-8 border-t border-[#E4E4E7]">
                <h2 className="text-[18px] font-bold text-[#18181B]">
                  주요 진출 산업
                </h2>
                <p className="mt-1 text-[12.5px] text-[#71717A]">
                  readme.에 등록된 공개 동문 프로필 기준 자동 집계
                </p>
                {activeIndustries.length > 0 ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[14px] font-medium text-[#18181B]">
                    {activeIndustries.map((ind, idx) => (
                      <React.Fragment key={ind}>
                        <span>{ind}</span>
                        {idx < activeIndustries.length - 1 && (
                          <span className="text-[#D4D4D8]">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-[13.5px] text-[#71717A]">
                    아직 등록된 공개 산업 정보가 충분하지 않습니다.
                  </p>
                )}
              </section>

              <section className="pt-8 border-t border-[#E4E4E7]">
                <h2 className="text-[18px] font-bold text-[#18181B]">
                  중국학 전공과의 연결점
                </h2>
                <p className="mt-1 text-[12.5px] text-[#71717A]">
                  일반적인 직무 역량과 중국학대학 전공 강점이 만나는 지점입니다.
                </p>
                <div className="mt-4 space-y-4">
                  {config.majorConnections.map((conn) => (
                    <div
                      key={conn.title}
                      className="pl-3.5 border-l-2 border-[#254EDB]"
                    >
                      <div className="text-[14.5px] font-bold text-[#18181B]">
                        {conn.title}
                      </div>
                      <p className="mt-1 text-[13.5px] leading-[1.65] text-[#3F3F46]">
                        {conn.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: 관련 선배 */}
          {activeTab === 'mentors' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                <div className="text-[13.5px] text-[#3F3F46]">
                  총{' '}
                  <strong className="text-[#18181B]">
                    {sortedAlumni.length}명
                  </strong>
                  의 공개 동문
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  {[
                    { id: 'recent', label: '최신 활동순' },
                    { id: 'answers', label: '기록이 많은 순' },
                    { id: 'studentId', label: '학번순' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMentorSort(opt.id as typeof mentorSort)}
                      className={`px-2.5 py-1 rounded-[6px] transition-colors ${
                        mentorSort === opt.id
                          ? 'bg-[#18181B] text-[#FFFFFF] font-semibold'
                          : 'text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {sortedAlumni.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[15px] font-semibold text-[#18181B]">
                    아직 이 분야의 선배가 등록되지 않았어요.
                  </p>
                  <p className="mt-1 text-[13px] text-[#71717A]">
                    관련 기록이 더 쌓이면 이곳에서 확인할 수 있어요.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E4E4E7]">
                  {sortedAlumni.map((item) => {
                    const p = item.profile;
                    const deptDisplay =
                      p.privacy?.showDepartmentAndId !== false
                        ? `${p.studentId} · ${p.department}`
                        : p.studentId;
                    return (
                      <div
                        key={p.userId}
                        className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div
                            style={{
                              backgroundColor: config.backgroundColor,
                              color: config.color,
                            }}
                            className="w-11 h-11 rounded-full font-bold text-[15px] flex items-center justify-center shrink-0"
                          >
                            {p.name.slice(0, 1)}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[15.5px] font-bold text-[#18181B]">
                                {p.name}
                              </span>
                              <span className="text-[12.5px] text-[#71717A]">
                                {deptDisplay}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#EEF2FF] text-[#254EDB] text-[11px] font-semibold">
                                <UserCheck className="w-3 h-3" />
                                인증 멘토
                              </span>
                            </div>

                            <div className="mt-1 text-[13.5px] font-medium text-[#3F3F46]">
                              {item.publicCompanyOrIndustry} ·{' '}
                              {p.currentJob || config.name}
                              {p.careerYears ? ` (${p.careerYears})` : ''}
                            </div>

                            {p.headline && (
                              <p className="mt-1 text-[13px] text-[#71717A] line-clamp-1">
                                {p.headline}
                              </p>
                            )}

                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              {(p.expertiseKeywords || [])
                                .slice(0, 4)
                                .map((kw) => (
                                  <span
                                    key={kw}
                                    className="px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E4E4E7] text-[11.5px] text-[#3F3F46]"
                                  >
                                    {kw.startsWith('#') ? kw : `#${kw}`}
                                  </span>
                                ))}
                              {p.coffeeChatAvailable && (
                                <span className="text-[11.5px] font-medium text-[#254EDB] ml-1">
                                  · 커피챗 가능
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onOpenMentorProfile(p.userId)}
                            className="h-8 px-3 rounded-[7px] border border-[#D4D4D8] hover:bg-[#FAFAFA] text-[12.5px] font-medium text-[#18181B]"
                          >
                            프로필 보기
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onAskMentorDirectly(
                                p,
                                `[${config.name}] ${p.name} 선배님께 직무 준비와 관련해 질문드립니다.`
                              )
                            }
                            className="h-8 px-3 rounded-[7px] bg-[#254EDB] hover:bg-[#1D3FB8] text-[12.5px] font-semibold text-[#FFFFFF] inline-flex items-center gap-1"
                          >
                            <MessageSquarePlus className="w-3.5 h-3.5" />
                            질문하기
                          </button>
                          {p.coffeeChatAvailable && (
                            <button
                              type="button"
                              onClick={() =>
                                onAskMentorDirectly(
                                  p,
                                  `[커피챗 신청 · ${config.name}] ${p.name} 선배님과 커리어 대화를 나누고 싶습니다.`
                                )
                              }
                              className="h-8 px-3 rounded-[7px] border border-[#254EDB] text-[#254EDB] hover:bg-[#EEF2FF] text-[12.5px] font-semibold"
                            >
                              커피챗 신청
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 커리어 여정 */}
          {activeTab === 'journey' && (
            <div>
              {alumniWithJourneys.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[15px] font-semibold text-[#18181B]">
                    아직 공개된 커리어 여정이 등록되지 않았어요.
                  </p>
                  <p className="mt-1 text-[13px] text-[#71717A]">
                    관련 기록이 더 쌓이면 이곳에서 확인할 수 있어요.
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  {alumniWithJourneys.map((item) => {
                    const p = item.profile;
                    return (
                      <div
                        key={p.userId}
                        className="pb-8 border-b border-[#E4E4E7] last:border-b-0"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <div>
                            <span className="text-[16px] font-bold text-[#18181B]">
                              {p.name} 선배
                            </span>
                            <span className="ml-2 text-[13px] text-[#71717A]">
                              {p.studentId} · {p.currentJob || config.name}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenMentorProfile(p.userId)}
                            className="text-[12.5px] font-semibold text-[#254EDB] hover:underline inline-flex items-center gap-1"
                          >
                            <span>전체 커리어 여정 보기</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <ol className="relative border-l border-[#E4E4E7] ml-2 space-y-4">
                          {item.publicJourneys.map((step) => (
                            <li key={step.id} className="pl-5 relative">
                              <span
                                style={{ backgroundColor: config.color }}
                                className="w-2 h-2 rounded-full absolute -left-[4.5px] top-2"
                              />
                              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#71717A]">
                                <span className="font-semibold text-[#3F3F46]">
                                  {step.type}
                                </span>
                                <span>·</span>
                                <span>
                                  {step.startDate}
                                  {step.endDate ? ` ~ ${step.endDate}` : ''}
                                </span>
                              </div>
                              <div className="mt-0.5 text-[14.5px] font-bold text-[#18181B]">
                                {step.title}{' '}
                                {step.organization && (
                                  <span className="font-normal text-[13px] text-[#71717A]">
                                    ({step.organization})
                                  </span>
                                )}
                              </div>
                              {step.description && (
                                <p className="mt-1 text-[13px] text-[#3F3F46] leading-[1.6]">
                                  {step.description}
                                </p>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: 질문·답변 */}
          {activeTab === 'qa' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2 text-[12.5px]">
                  {[
                    { id: 'recent', label: '최신순' },
                    { id: 'helpful', label: '공감순' },
                    { id: 'answers', label: '답변이 많은 순' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQaSort(opt.id as typeof qaSort)}
                      className={`px-2.5 py-1 rounded-[6px] transition-colors ${
                        qaSort === opt.id
                          ? 'bg-[#18181B] text-[#FFFFFF] font-semibold'
                          : 'text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenDirectQuestion(
                      `[${config.name}] 직무 준비와 관련해 선배님들께 질문드립니다.`
                    )
                  }
                  className="h-8 px-3.5 rounded-[7px] bg-[#254EDB] hover:bg-[#1D3FB8] text-[12.5px] font-semibold text-[#FFFFFF] inline-flex items-center gap-1.5"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>이 직무에 대해 질문하기</span>
                </button>
              </div>

              {qaDocs.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[15px] font-semibold text-[#18181B]">
                    아직 이 분야의 질문·답변이 등록되지 않았어요.
                  </p>
                  <p className="mt-1 text-[13px] text-[#71717A]">
                    관련 기록이 더 쌓이면 이곳에서 확인할 수 있어요.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E4E4E7]">
                  {qaDocs.map((doc, idx) => (
                    <article key={doc.id} className="py-5">
                      <div className="flex items-center justify-between text-[12px] text-[#71717A]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#254EDB]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          답변 완료
                        </span>
                        <span>{doc.dateLabel}</span>
                      </div>
                      <h3 className="mt-1.5 text-[16px] font-bold text-[#18181B]">
                        {doc.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.65] text-[#3F3F46] line-clamp-2">
                        {doc.excerpt}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[12px] text-[#71717A]">
                        <span>답변: {doc.authorLabel}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigateSource({ ...doc, citeNumber: idx + 1 })
                          }
                          className="font-semibold text-[#254EDB] hover:underline"
                        >
                          원문 보기 →
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: 아카이브 */}
          {activeTab === 'archive' && (
            <div>
              {archiveDocs.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[15px] font-semibold text-[#18181B]">
                    아직 이 분야의 아카이브 기록이 등록되지 않았어요.
                  </p>
                  <p className="mt-1 text-[13px] text-[#71717A]">
                    관련 기록이 더 쌓이면 이곳에서 확인할 수 있어요.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E4E4E7]">
                  {archiveDocs.map((doc, idx) => (
                    <article
                      key={doc.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-start gap-4"
                    >
                      <div
                        style={{
                          backgroundColor: config.backgroundColor,
                          color: config.color,
                        }}
                        className="w-full sm:w-36 h-24 rounded-[8px] flex flex-col items-center justify-center shrink-0 border border-black/5"
                      >
                        <IconComponent className="w-6 h-6" />
                        <span className="mt-1 text-[10.5px] font-bold tracking-wider">
                          {doc.sourceType}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-[12px] text-[#71717A]">
                          <span
                            style={{ color: config.color }}
                            className="font-semibold"
                          >
                            {doc.sourceType}
                          </span>
                          <span>·</span>
                          <span>{doc.dateLabel}</span>
                        </div>
                        <h3 className="mt-1 text-[16px] font-bold text-[#18181B]">
                          {doc.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#3F3F46] line-clamp-2">
                          {doc.excerpt}
                        </p>
                        <div className="mt-3 flex items-center justify-between text-[12px] text-[#71717A]">
                          <span>참여 선배: {doc.authorLabel}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateSource({ ...doc, citeNumber: idx + 1 })
                            }
                            className="font-semibold text-[#254EDB] hover:underline"
                          >
                            아카이브 보기 →
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: 준비 가이드 (4. 직무별 필요 역량 및 준비 가이드) */}
          {activeTab === 'guide' && (
            <div className="space-y-12">
              {/* 상단 가이드 헤더 */}
              <div>
                <div className="text-[11.5px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
                  CAREER GUIDE / {config.englishName}
                </div>
                <h2 className="mt-1 text-[22px] font-bold text-[#18181B]">
                  {config.name} 직무 준비 가이드
                </h2>
                <p className="mt-1 text-[13.5px] text-[#71717A]">
                  선배들의 공개 경험과 조언에서 확인한 주요 준비 요소입니다.
                </p>
              </div>

              {/* 4-1. 주요 필요 역량 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <h3 className="text-[17px] font-bold text-[#18181B]">
                  선배들이 언급한 주요 역량
                </h3>
                <p className="mt-1 text-[12px] text-[#71717A]">
                  동일 기록 내 중복을 제외한 참고 집계이며, 역량의 절대적
                  중요도나 취업 필수 요건을 의미하지 않습니다.
                </p>

                <div className="mt-5 space-y-5">
                  {config.competencies.map((comp) => {
                    const count = competencyStats.mentions[comp.id] || 0;
                    const widthPct = Math.max(
                      8,
                      Math.round((count / maxCompetencyMention) * 100)
                    );

                    return (
                      <div key={comp.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[14.5px] font-semibold text-[#18181B]">
                            {comp.name}
                          </span>
                          {competencyStats.hasSufficientData && count > 0 && (
                            <span className="text-[12.5px] font-medium text-[#71717A]">
                              {count}건 언급
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#3F3F46]">
                          {comp.description}
                        </p>
                        {competencyStats.hasSufficientData && count > 0 && (
                          <div className="mt-2 h-2 w-full rounded-full bg-[#F4F4F5] overflow-hidden">
                            <div
                              style={{
                                width: `${widthPct}%`,
                                backgroundColor: config.color,
                              }}
                              className="h-full rounded-full transition-all duration-300"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4-2. 관련 어학 및 자격증 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <h3 className="text-[17px] font-bold text-[#18181B]">
                  관련 어학 및 자격증
                </h3>
                <p className="mt-1 text-[12px] text-[#71717A]">
                  필수 취득 요건이 아닌 직무 이해와 역량 보완을 위한 참고
                  항목입니다.
                </p>

                {seniorRegisteredCerts.length > 0 && (
                  <div className="mt-4 p-3.5 rounded-[8px] bg-[#FAFAFA] border border-[#E4E4E7]">
                    <div className="text-[12px] font-bold text-[#18181B] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#254EDB]" />
                      <span>선배 공개 프로필에 등록된 실제 어학·자격 기록</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {seniorRegisteredCerts.map((item) => (
                        <div
                          key={item.mentorName}
                          className="text-[13px] text-[#3F3F46]"
                        >
                          <strong className="text-[#18181B]">
                            {item.mentorName} ({item.studentId})
                          </strong>
                          : {item.summary}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                  {config.certifications.map((cert) => (
                    <div key={cert.name} className="py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-[14.5px] font-bold text-[#18181B]">
                          {cert.name}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[#F4F4F5] text-[#71717A]">
                          참고 자격 정보
                        </span>
                      </div>
                      <p className="mt-1 text-[13.5px] text-[#3F3F46]">
                        {cert.description}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[#71717A]">
                        활용: {cert.usage}
                      </p>
                      {cert.seniorTip && (
                        <p className="mt-1.5 text-[12.5px] text-[#254EDB]">
                          선배 조언: {cert.seniorTip}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* 4-3. 추천 대학생활 경험 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <h3 className="text-[17px] font-bold text-[#18181B]">
                  선배들의 주요 경험
                </h3>
                <div className="mt-4 space-y-4">
                  {config.recommendedActivities.map((act) => (
                    <div key={act.title} className="flex items-start gap-3">
                      <span
                        style={{ color: config.color }}
                        className="font-bold text-[14px] mt-0.5 shrink-0"
                      >
                        →
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[14.5px] font-bold text-[#18181B]">
                            {act.title}
                          </span>
                          <span className="text-[11px] text-[#71717A]">
                            ({act.type})
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13.5px] text-[#3F3F46]">
                          {act.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4-4. 학년별 준비 가이드 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <h3 className="text-[17px] font-bold text-[#18181B]">
                  학년별 준비 가이드
                </h3>
                <p className="mt-1 text-[12px] text-[#71717A]">
                  개인별 상황에 따라 유연하게 조정할 수 있는 단계별 참고
                  로드맵입니다.
                </p>

                <div className="mt-5 relative border-l border-[#E4E4E7] ml-2 space-y-6">
                  {config.gradeGuides.map((step) => (
                    <div key={step.grade} className="pl-5 relative">
                      <span
                        style={{ backgroundColor: config.color }}
                        className="w-2.5 h-2.5 rounded-full absolute -left-[5.5px] top-1.5"
                      />
                      <div className="text-[14.5px] font-bold text-[#18181B]">
                        {step.grade} — {step.stageTitle}
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {step.items.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-[13.5px] text-[#3F3F46] flex items-start gap-2"
                          >
                            <span className="text-[#A1A1AA]">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4-5. 선배들이 전하는 실제 조언 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <h3 className="text-[17px] font-bold text-[#18181B]">
                  먼저 준비해 본 선배들의 이야기
                </h3>

                {categoryDocs.length === 0 ? (
                  <p className="mt-3 text-[13.5px] text-[#71717A]">
                    아직 등록된 선배 조언 기록이 없습니다.
                  </p>
                ) : (
                  <div className="mt-4 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                    {categoryDocs.slice(0, 4).map((doc, idx) => (
                      <div key={doc.id} className="py-4">
                        <div className="flex items-center justify-between text-[12px] text-[#71717A]">
                          <span className="font-semibold text-[#18181B]">
                            {doc.authorLabel}
                          </span>
                          <span>{doc.jobCategory}</span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#3F3F46]">
                          “{doc.excerpt}”
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigateSource({ ...doc, citeNumber: idx + 1 })
                          }
                          className="mt-2 text-[12.5px] font-semibold text-[#254EDB] hover:underline"
                        >
                          원문 보기 →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* 4-6. Ask readme. 연동 */}
              <section className="pt-8 border-t border-[#E4E4E7]">
                <div className="p-5 rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[15.5px] font-bold text-[#18181B]">
                      더 궁금한 점이 있나요?
                    </div>
                    <p className="mt-1 text-[13px] text-[#3F3F46]">
                      우리 학과 선배들의 경험을 바탕으로 나에게 필요한 준비
                      방향을 찾아보세요.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onAskReadmeWithPrompt(
                        `중국학 전공자가 ${config.name} 직무를 준비하려면 어떤 경험과 역량을 쌓아야 할까요?`,
                        config.name
                      )
                    }
                    className="h-9 px-4 rounded-[8px] bg-[#254EDB] hover:bg-[#1D3FB8] text-[13px] font-semibold text-[#FFFFFF] inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask readme.로 더 알아보기</span>
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
