import { getAllExtendedProfiles } from '../profile/profileStorage';
import type { ExtendedCareerProfile } from '../profile/profileTypes';
import type {
  AskConversationSession,
  CurrentPageContextInfo,
  PanelSearchScope,
  RagDocument,
  SavedAskLibraryItem,
  VerifiedSourceItem,
} from './askTypes';

const ASK_SESSIONS_KEY = 'hufs_readme_ask_sessions_v1';
const ASK_LIBRARY_KEY = 'hufs_readme_ask_library_v1';

const BASE_PUBLIC_RECORDS: RagDocument[] = [
  {
    id: 'qa-101',
    sourceType: '선배 답변',
    title: 'HSK 6급 205점 정도인데 상반기 해외영업 직무 바로 지원해도 될까요?',
    authorId: 'men-2',
    authorLabel: '18학번 최민준 선배',
    jobCategory: '해외영업·무역',
    dateLabel: '2026-2학기',
    excerpt:
      '현직 기준 6급 200점만 넘으면 서류 어학 커트라인은 무난히 통과합니다. 점수 올리는 데 한 학기 쓰기보다는 지금 바로 지원하면서 자소서와 면접 감각을 익히는 걸 추천합니다.',
    fullText:
      '질문: HSK 6급 205점인데 상반기 해외영업 직무 지원 가능 여부. 최민준(18학번 졸업생 · 대기업 종합상사 해외영업·무역) 답변: 현직 기준 HSK 6급 200점 이상이면 어학 커트라인은 통과합니다. 어학 고득점보다 무역 실무 용어, 바이어 응대 경험, 영어 회화(OPIc IH 이상) 병행이 실제 면접에서 훨씬 변별력이 높습니다.',
    tags: ['해외영업', '무역', 'HSK', '어학', '상반기취업'],
    targetTab: 'answers',
    isPublic: true,
  },
  {
    id: 'qa-102',
    sourceType: '선배 답변',
    title:
      '비전공자 중어중문 학생이 IT 서비스 기획(PM) 인턴에 합격하려면 무엇부터 해야 할까요?',
    authorId: 'men-1',
    authorLabel: '17학번 김서연 선배',
    jobCategory: 'IT·기획/PM',
    dateLabel: '2026-2학기',
    excerpt:
      '개발 지식보다 중요한 것은 사용자 문제를 정의하고 논리적인 화면 흐름으로 풀어내는 능력입니다. 중국 로컬 앱(샤오홍슈·메이투안) UX를 분석해 개선 기획서를 만들어 보세요.',
    fullText:
      '질문: 중국학 전공 비전공자의 IT 서비스 기획 PM 취업 준비. 김서연(17학번 졸업생 · 판교 IT 플랫폼 IT·기획/PM) 답변: 코딩 능력보다 사용자의 불편함을 발견하고 해결 가설을 세우는 경험이 중요합니다. 교내 학회나 사이드 프로젝트에서 직접 유저 인터뷰를 진행하고, 기존 앱의 온보딩·결제 플로우를 분석해 와이어프레임과 개선 지표를 정리한 포트폴리오가 서류 합격에 큰 도움이 되었습니다.',
    tags: ['IT', '서비스기획', 'PM', '포트폴리오', '인턴', '비전공자'],
    targetTab: 'answers',
    isPublic: true,
  },
  {
    id: 'qa-103',
    sourceType: '선배 답변',
    title:
      '중국 교환학생 1년 vs 국내 직무 인턴 6개월, 3학년 2학기 기준 어떤 선택이 나을까요?',
    authorId: 'men-3',
    authorLabel: '16학번 한지우 선배',
    jobCategory: '금융·컨설팅',
    dateLabel: '2026-1학기',
    excerpt:
      '이미 HSK 6급과 회화 실력이 갖춰져 있다면 직무 인턴이 채용 시장에서 더 직접적으로 평가받습니다. 반대로 현지 시장 감각과 어학 몰입이 필요하다면 교환학생 후 인턴을 추천합니다.',
    fullText:
      '질문: 교환학생과 직무 인턴 선택 고민. 한지우(16학번 졸업생 · 글로벌 전략컨설팅 금융·컨설팅) 답변: 기업 채용 담당자는 학벌·어학보다 해당 직무와 연관된 실무 경험을 우선 봅니다. 어학 점수가 이미 확보되어 있다면 인턴을 통해 직무 적합성을 증명하는 것이 유리하며, 교환학생을 다녀온다면 단순 어학연수에 그치지 않고 현지 시장 리서치나 기업 탐방 결과를 기록으로 남겨야 합니다.',
    tags: ['교환학생', '인턴', '3학년', '진로선택', '스펙'],
    targetTab: 'answers',
    isPublic: true,
  },
  {
    id: 'qa-104',
    sourceType: '선배 답변',
    title: '이중전공으로 상경계열(경영·경제)을 꼭 해야 취업에 유리할까요?',
    authorId: 'men-4',
    authorLabel: '19학번 임채원 선배',
    jobCategory: '마케팅·브랜딩',
    dateLabel: '2026-2학기',
    excerpt:
      '이중전공 자체가 합격을 보장하지는 않지만, 재무·마케팅 기초 용어를 이해하고 직무 관련 프로젝트 기회를 넓히는 데는 분명한 도움이 됩니다.',
    fullText:
      '질문: 중국학 단일전공 vs 상경계 이중전공. 임채원(19학번 졸업생 · 글로벌 뷰티 대기업 마케팅·브랜딩) 답변: 마케팅이나 브랜드 기획 직무에서는 이중전공 여부보다 실제 캠페인 기획, 데이터 분석(GA4, SQL), SNS 채널 운영 경험이 더 중요하게 평가됩니다. 다만 상경계 수업을 통해 비즈니스 지표와 손익 구조를 이해하면 실무 적응이 빨라집니다.',
    tags: ['이중전공', '단일전공', '마케팅', '브랜딩', '상경계'],
    targetTab: 'answers',
    isPublic: true,
  },
  {
    id: 'mentoring-201',
    sourceType: '학과 멘토링',
    title:
      '2026-2학기 학과 멘토링 2회차 · 비전공자의 IT 서비스 기획 포트폴리오 작성법',
    authorId: 'men-1',
    authorLabel: '17학번 김서연 멘토 · 멘토링 2회차',
    jobCategory: 'IT·기획/PM',
    dateLabel: '2026-2학기',
    excerpt:
      '포트폴리오는 기능 나열이 아니라 "문제 배경 → 사용자 데이터/인터뷰 근거 → 해결 가설 → 화면 설계(Figma) → 회고"의 5단계 구조로 10~15페이지 이내로 압축하는 것이 좋습니다.',
    fullText:
      '학과 멘토링 2회차 요약 (멘토: 17학번 김서연, 판교 IT 플랫폼 PM): 서류 통과율을 높이는 PM 포트폴리오 구성법. 1) 프로젝트 선정: 교내 학회, 공모전, 기존 서비스 역기획 중 문제 해결 과정이 뚜렷한 2~3개만 선택. 2) 중국어 강점 활용: 샤오홍슈, 핀둬둬 등 중국 플랫폼의 UX 사례 비교 분석을 포함하면 중국학 전공자만의 차별점이 됨. 3) 인턴십 및 스타트업 실무 경험에서 협업 방식을 구체적으로 기술.',
    tags: ['멘토링', '포트폴리오', '서비스기획', 'PM', 'Figma', 'IT'],
    targetTab: 'archive',
    isPublic: true,
  },
  {
    id: 'mentoring-202',
    sourceType: '학과 멘토링',
    title:
      '2026-1학기 학과 멘토링 1회차 · 무역진흥 공기업 및 공공기관 해외사업 준비 로드맵',
    authorId: 'men-6',
    authorLabel: '17학번 오세훈 멘토 · 멘토링 1회차',
    jobCategory: '공기업·공무원',
    dateLabel: '2026-1학기',
    excerpt:
      '무역·통상 공기업은 HSK 6급 고득점과 국제무역사 1급·무역영어 1급으로 서류 가산점을 확보한 뒤, NCS 직업기초능력과 전공 필기(무역학·경제학)에 집중해야 합니다.',
    fullText:
      '학과 멘토링 1회차 요약 (멘토: 17학번 오세훈, 무역진흥 공기업 해외사업팀): 공기업 어학특기자 및 일반 전형 준비 전략. GTEP(청년무역전문가양성사업단) 활동과 해외 무역관 인턴십 경험은 블라인드 면접에서 실제 중소기업 수출 바이어 발굴 사례로 활용할 수 있어 매우 효과적입니다.',
    tags: ['멘토링', '공기업', '공공기관', 'NCS', 'GTEP', '국제무역사', '무역'],
    targetTab: 'archive',
    isPublic: true,
  },
  {
    id: 'lecture-301',
    sourceType: '동문·직무 특강',
    title:
      '2026-2학기 동문 특강 · 중국 사업 리서치와 전략컨설팅·금융권 커리어 패스',
    authorId: 'men-3',
    authorLabel: '16학번 한지우 동문 · 동문 특강',
    jobCategory: '금융·컨설팅',
    dateLabel: '2026-2학기',
    excerpt:
      '중국어 원문 공시와 현지 산업 리포트를 직접 읽고 구조화할 수 있는 역량은 리서치·컨설팅·IB 업계에서 강력한 무기입니다. 학부 시절 RA(리서치 어시스턴트) 인턴을 적극 노려보세요.',
    fullText:
      '2026-2학기 동문 직무 특강 (연사: 16학번 한지우, 글로벌 전략컨설팅): 중국학 전공자의 금융·컨설팅 진출 전략. 1) 중국 현지 산업 트렌드와 기업 재무제표를 읽는 기초 회계·재무 지식 습득. 2) 컨설팅 펌 RA 인턴십을 통한 문제 구조화(MECE) 훈련. 3) 영어 비즈니스 커뮤니케이션 역량 병행.',
    tags: ['동문특강', '금융', '컨설팅', 'RA인턴', '리서치', '중국사업'],
    targetTab: 'archive',
    isPublic: true,
  },
  {
    id: 'lecture-302',
    sourceType: '동문·직무 특강',
    title:
      '2026-1학기 직무 특강 · 글로벌 소비재·뷰티 기업의 중화권 브랜드 마케팅 실무',
    authorId: 'men-4',
    authorLabel: '19학번 임채원 동문 · 직무 특강',
    jobCategory: '마케팅·브랜딩',
    dateLabel: '2026-1학기',
    excerpt:
      '중화권 마케팅에서는 단순 번역을 넘어 현지 Z세대 커뮤니티(샤오홍슈, 더우인)의 밈과 소비 맥락을 반영한 로컬 캠페인 기획력이 핵심입니다.',
    fullText:
      '2026-1학기 직무 특강 (연사: 19학번 임채원, 글로벌 뷰티 대기업 마케팅): 중화권 브랜드 마케팅 직무 준비법. 학부 시절 직접 SNS 계정을 운영해 본 경험, 뷰티·소비재 서포터즈 활동, 데이터 기반 콘텐츠 성과 분석 경험이 면접에서 높이 평가됩니다.',
    tags: ['직무특강', '마케팅', '뷰티', '소비재', '샤오홍슈', '브랜딩'],
    targetTab: 'archive',
    isPublic: true,
  },
];

function buildMentorProfileDocs(
  profiles: Record<string, ExtendedCareerProfile>
): RagDocument[] {
  const docs: RagDocument[] = [];
  for (const p of Object.values(profiles)) {
    if (p.role !== '졸업생') continue;
    const companyLabel =
      p.privacy?.showCompanyName && p.company
        ? p.company
        : p.industry || '현직 기업';
    const deptLabel = p.privacy?.showDepartmentAndId
      ? `${p.studentId} ${p.department}`
      : p.studentId;
    const keywords = (p.expertiseKeywords || []).join(', ');
    const topicsText = (p.mentoringTopics || [])
      .map((t) => `${t.title}: ${t.description}`)
      .join(' / ');
    const prepText = p.jobPreparation
      ? `준비기간: ${p.jobPreparation.prepPeriod || ''}, 자격/어학: ${
          p.jobPreparation.certificationsSummary || ''
        }, 인턴: ${p.jobPreparation.internSummary || ''}, 서류팁: ${
          p.jobPreparation.resumeTips || ''
        }, 면접팁: ${p.jobPreparation.interviewTips || ''}`
      : '';

    docs.push({
      id: `profile-${p.userId}`,
      sourceType: '선배 커리어 프로필',
      title: `${p.name} 선배 커리어 프로필 (${companyLabel} · ${
        p.currentJob || '멘토'
      })`,
      authorId: p.userId,
      authorLabel: `${deptLabel} ${p.name} 선배`,
      jobCategory: p.currentJob || '기타',
      dateLabel: p.careerYears || '현직 졸업생',
      excerpt:
        p.headline ||
        p.bio ||
        `${companyLabel}에서 ${p.currentJob || ''} 직무로 근무 중입니다.`,
      fullText: `${p.name} (${deptLabel}, ${companyLabel} ${
        p.currentJob || ''
      }). 한줄소개: ${p.headline}. 상세소개: ${
        p.privacy?.showDetailedBio ? p.bio : ''
      }. 담당업무: ${
        p.jobDescription || ''
      }. 전문분야: ${keywords}. 상담주제: ${topicsText}. 취업준비노하우: ${prepText}. 후배에게: ${
        p.messageToJuniors || ''
      }`,
      tags: [
        p.currentJob || '',
        p.industry || '',
        ...(p.expertiseKeywords || []).map((k) => k.replace('#', '')),
      ].filter(Boolean),
      targetTab: 'profile',
      isPublic: true,
    });

    if (p.privacy?.showCareerJourney && Array.isArray(p.careerJourney)) {
      const publicSteps = p.careerJourney.filter((j) => j.isPublic);
      if (publicSteps.length > 0) {
        const journeySummary = publicSteps
          .map(
            (s) =>
              `[${s.startDate}${s.endDate ? `~${s.endDate}` : ''}] ${
                s.type
              } - ${s.title} (${s.organization}): ${s.description}${
                s.learning ? ` (배운 점: ${s.learning})` : ''
              }`
          )
          .join('\n');

        docs.push({
          id: `journey-${p.userId}`,
          sourceType: 'Career Journey',
          title: `${p.name} 선배의 대학·취업 커리어 여정 타임라인`,
          authorId: p.userId,
          authorLabel: `${deptLabel} ${p.name} 선배`,
          jobCategory: p.currentJob || '기타',
          dateLabel: '커리어 여정 기록',
          excerpt: publicSteps
            .slice(0, 3)
            .map((s) => s.title)
            .join(' → '),
          fullText: `${p.name} 선배의 공개 커리어 여정:\n${journeySummary}`,
          tags: [p.currentJob || '', '커리어여정', '타임라인', '취업과정'],
          targetTab: 'profile',
          isPublic: true,
        });
      }
    }
  }
  return docs;
}

export function getAllPublicRagDocuments(): RagDocument[] {
  const profiles = getAllExtendedProfiles();
  const profileDocs = buildMentorProfileDocs(profiles);
  return [...BASE_PUBLIC_RECORDS, ...profileDocs].filter(
    (doc) => doc.isPublic && !doc.isDeleted
  );
}

export function detectCurrentPageContext(
  isProfileViewOpen: boolean,
  activeProfileName?: string
): CurrentPageContextInfo {
  if (isProfileViewOpen) {
    return {
      pageKey: 'profile',
      pageLabel: activeProfileName
        ? `${activeProfileName} 프로필`
        : '커리어 프로필',
      summaryText: extractVisibleMainText(),
      pageActions: ['현재 페이지 요약하기', '나와 맞는 선배 찾기'],
    };
  }

  const mainEl = document.querySelector('main') || document.body;
  const headingText = Array.from(mainEl.querySelectorAll('h1, h2'))
    .map((h) => h.textContent?.trim() || '')
    .join(' ');

  if (
    headingText.includes('반가워요') ||
    headingText.includes('어떤 커리어가 궁금한가요')
  ) {
    return {
      pageKey: 'home',
      pageLabel: '홈 피드',
      summaryText: extractVisibleMainText(),
      pageActions: [
        '현재 페이지 요약하기',
        '관련 선배 답변 찾아보기',
        '나와 맞는 선배 찾기',
        '관심 직무 탐색하기',
      ],
    };
  }
  if (headingText.includes('답변함')) {
    return {
      pageKey: 'answers',
      pageLabel: '선배 답변함',
      summaryText: extractVisibleMainText(),
      pageActions: ['현재 페이지 요약하기', '관련 선배 답변 찾아보기'],
    };
  }
  if (headingText.includes('선배 찾기')) {
    return {
      pageKey: 'mentors',
      pageLabel: '선배 찾기',
      summaryText: extractVisibleMainText(),
      pageActions: ['나와 맞는 선배 찾기', '관심 직무 탐색하기'],
    };
  }
  if (headingText.includes('아카이브')) {
    return {
      pageKey: 'archive',
      pageLabel: '아카이브',
      summaryText: extractVisibleMainText(),
      pageActions: ['현재 페이지 요약하기', '관심 직무 탐색하기'],
    };
  }
  if (headingText.includes('내 서재')) {
    return {
      pageKey: 'library',
      pageLabel: '내 서재',
      summaryText: extractVisibleMainText(),
      pageActions: ['현재 페이지 요약하기', '관련 선배 답변 찾아보기'],
    };
  }

  return {
    pageKey: 'other',
    pageLabel: '현재 화면',
    summaryText: extractVisibleMainText(),
    pageActions: [
      '현재 페이지 요약하기',
      '관련 선배 답변 찾아보기',
      '나와 맞는 선배 찾기',
    ],
  };
}

function extractVisibleMainText(): string {
  const container = document.querySelector('main') || document.body;
  const clone = container.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll('[data-ask-panel="true"]')
    .forEach((el) => el.remove());
  return (clone.innerText || clone.textContent || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1800);
}

function extractQueryTokens(query: string): string[] {
  const cleaned = query
    .toLowerCase()
    .replace(/[?!.,/()·'"~]/g, ' ')
    .trim();

  const rawTokens = cleaned.split(/\s+/).filter((t) => t.length >= 2);
  const expanded = new Set<string>(rawTokens);

  const synonymGroups: string[][] = [
    ['기획', 'pm', '서비스기획', '프로덕트', 'it'],
    ['해외영업', '무역', '상사', '수출', '바이어'],
    ['마케팅', '브랜딩', '콘텐츠', '뷰티', '소비재'],
    ['금융', '컨설팅', '리서치', '전략', 'ib'],
    ['공기업', '공무원', 'ncs', '공공기관', '무역진흥'],
    ['이중전공', '복수전공', '부전공', '단일전공', '상경'],
    ['교환학생', '어학연수', '현지', '중국'],
    ['인턴', '실무', '현장실습', '채용전환'],
    ['자격증', 'hsk', '어학', '무역사', 'sqld'],
    ['포트폴리오', '자소서', '면접', '서류'],
  ];

  for (const token of rawTokens) {
    for (const group of synonymGroups) {
      if (group.some((g) => token.includes(g) || g.includes(token))) {
        group.forEach((g) => expanded.add(g));
      }
    }
  }

  return Array.from(expanded);
}

export function retrieveScopedDocuments(
  query: string,
  scope: PanelSearchScope,
  userId: string,
  pageContext: CurrentPageContextInfo,
  topK = 6
): RagDocument[] {
  if (scope === '현재 페이지') {
    const currentDoc: RagDocument = {
      id: `current-page-${pageContext.pageKey}`,
      sourceType: '현재 페이지',
      title: `현재 보고 있는 화면 (${pageContext.pageLabel})`,
      authorLabel: '현재 화면 맥락',
      jobCategory: '화면 요약·분석',
      dateLabel: '실시간 화면',
      excerpt: pageContext.summaryText.slice(0, 140),
      fullText:
        pageContext.summaryText ||
        '현재 화면에 표시된 커리어 커뮤니티 콘텐츠입니다.',
      tags: ['현재페이지', pageContext.pageLabel],
      targetTab: 'current',
      isPublic: true,
    };
    const relatedPublic = retrieveFromDocs(
      query,
      getAllPublicRagDocuments(),
      3
    );
    return [currentDoc, ...relatedPublic];
  }

  if (scope === '내 서재') {
    const savedItems = getSavedAskLibrary(userId);
    const libDocs: RagDocument[] = savedItems.map((item) => ({
      id: item.id,
      sourceType: '내 서재',
      title: item.question,
      authorLabel: '내 서재 저장 기록',
      jobCategory: '저장된 AI 요약',
      dateLabel: new Date(item.savedAt).toLocaleDateString('ko-KR'),
      excerpt: item.answerMarkdown.slice(0, 120),
      fullText: `질문: ${item.question}\n저장된 답변: ${item.answerMarkdown}`,
      tags: ['내서재', '저장기록'],
      targetTab: 'current',
      isPublic: true,
    }));

    if (libDocs.length === 0) return [];
    const matched = retrieveFromDocs(query, libDocs, topK);
    return matched.length > 0 ? matched : libDocs.slice(0, 4);
  }

  const allDocs = getAllPublicRagDocuments();

  const filteredByScope = allDocs.filter((doc) => {
    if (scope === '전체 기록') return true;
    if (scope === '선배 답변') return doc.sourceType === '선배 답변';
    if (scope === '학과 멘토링') return doc.sourceType === '학과 멘토링';
    if (scope === '동문·직무 특강') return doc.sourceType === '동문·직무 특강';
    if (scope === '선배 프로필') {
      return (
        doc.sourceType === '선배 커리어 프로필' ||
        doc.sourceType === 'Career Journey'
      );
    }
    return true;
  });

  const matched = retrieveFromDocs(query, filteredByScope, topK);
  if (matched.length > 0) return matched;

  if (scope !== '전체 기록') {
    return filteredByScope.slice(0, topK);
  }
  return [];
}

function retrieveFromDocs(
  query: string,
  docs: RagDocument[],
  topK: number
): RagDocument[] {
  const tokens = extractQueryTokens(query);
  const isBroadExplore =
    query.includes('탐색') ||
    query.includes('추천') ||
    query.includes('나와 맞는') ||
    query.includes('요약') ||
    query.includes('직무') ||
    query.includes('역량') ||
    query.includes('중국학');

  if (tokens.length === 0 && !isBroadExplore) return [];

  const scored = docs.map((doc) => {
    const titleLower = doc.title.toLowerCase();
    const jobLower = doc.jobCategory.toLowerCase();
    const tagsLower = doc.tags.join(' ').toLowerCase();
    const bodyLower = doc.fullText.toLowerCase();

    let score = isBroadExplore ? 4 : 0;
    let matchedTokenCount = isBroadExplore ? 1 : 0;

    for (const token of tokens) {
      let hit = false;
      if (titleLower.includes(token)) {
        score += 5;
        hit = true;
      }
      if (jobLower.includes(token)) {
        score += 4;
        hit = true;
      }
      if (tagsLower.includes(token)) {
        score += 4;
        hit = true;
      }
      if (bodyLower.includes(token)) {
        score += 2;
        hit = true;
      }
      if (hit) matchedTokenCount += 1;
    }

    return { doc, score, matchedTokenCount };
  });

  return scored
    .filter((item) => item.score >= 4 && item.matchedTokenCount >= 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((item) => item.doc);
}

export function recommendMentorsForQuery(
  query: string,
  sourceAuthorIds: string[],
  viewerProfile?: ExtendedCareerProfile | null
): ExtendedCareerProfile[] {
  const profiles = Object.values(getAllExtendedProfiles()).filter(
    (p) => p.role === '졸업생'
  );
  const tokens = extractQueryTokens(query);
  const viewerInterests = viewerProfile?.interestedJobs || [];

  const scored = profiles.map((mentor) => {
    let score = 0;
    if (sourceAuthorIds.includes(mentor.userId)) score += 8;
    if (mentor.currentJob && viewerInterests.includes(mentor.currentJob))
      score += 5;
    if (
      viewerProfile?.department &&
      mentor.department === viewerProfile.department
    )
      score += 2;

    const mentorText = [
      mentor.currentJob || '',
      mentor.industry || '',
      mentor.headline || '',
      ...(mentor.expertiseKeywords || []),
    ]
      .join(' ')
      .toLowerCase();

    for (const t of tokens) {
      if (mentorText.includes(t)) score += 3;
    }
    return { mentor, score };
  });

  const matched = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.mentor);

  return matched.length > 0 ? matched : profiles.slice(0, 3);
}

// 백엔드 미연결(StackBlitz 등) 환경에서도 검색된 내부 기록만으로 근거 기반 AI 요약 답변 생성
export function synthesizeLocalGroundedAnswer(
  question: string,
  docs: RagDocument[]
): {
  answerMarkdown: string;
  verifiedSources: VerifiedSourceItem[];
  followUpQuestions: string[];
} {
  const topDocs = docs.slice(0, 4);
  const verifiedSources: VerifiedSourceItem[] = topDocs.map((doc, idx) => ({
    ...doc,
    citeNumber: idx + 1,
  }));

  const qLower = question.toLowerCase();

  // 1) 현재 페이지 요약 요청
  if (qLower.includes('현재 페이지') || qLower.includes('요약')) {
    const mainDoc = verifiedSources[0];
    const extraSources = verifiedSources.slice(1);
    const lines = [
      `현재 보고 계신 **${mainDoc.title}**의 핵심 내용을 정리했습니다. [1]`,
      ``,
      `### 주요 내용 요약`,
      `- **현재 화면 흐름**: ${
        mainDoc.excerpt || mainDoc.fullText.slice(0, 150)
      } [1]`,
    ];
    if (extraSources.length > 0) {
      extraSources.forEach((src) => {
        lines.push(
          `- **연관 선배 기록 (${src.jobCategory})**: ${src.excerpt} [${src.citeNumber}]`
        );
      });
    }
    return {
      answerMarkdown: lines.join('\n'),
      verifiedSources,
      followUpQuestions: [
        '이 직무에 합격한 선배들의 준비 기간과 스펙은 어떤가요?',
        '중국어 외에 추가로 준비해야 할 실무 역량을 알려주세요.',
        '관련 현직 선배 프로필을 추천해 주세요.',
      ],
    };
  }

  // 2) 교환학생 vs 인턴 선택 질문
  if (qLower.includes('교환학생') || qLower.includes('인턴')) {
    return {
      answerMarkdown: [
        `학과 선배들의 답변과 특강 기록을 종합하면, **현재 본인의 어학 완성도와 목표 직무에 따라 우선순위가 달라집니다.** [1]`,
        ``,
        `### 핵심 판단 기준`,
        `1. **직무 인턴을 우선 추천하는 경우**: 이미 HSK 6급과 기본 회화 역량이 갖춰져 있다면, 채용 시장에서는 직무 연관 실무 경험이 더 직접적으로 평가받습니다. [1]`,
        `2. **교환학생을 먼저 선택하는 경우**: 현지 시장 감각과 중국어 몰입 경험이 필요하다면 교환학생을 다녀오되, 단순 어학연수에 그치지 않고 현지 시장 리서치나 기업 탐방 기록을 포트폴리오로 남기는 것이 중요합니다. [1]`,
        `3. **직무별 활용 팁**: 리서치·컨설팅·금융권은 학부 시절 RA 인턴십을 [3], IT·기획 직무는 실제 사용자 문제를 정의해 본 프로젝트·인턴 경험을 높게 평가합니다. [2]`,
      ].join('\n'),
      verifiedSources,
      followUpQuestions: [
        '인턴 지원 전에 어떤 포트폴리오를 먼저 만들어야 할까요?',
        'HSK 6급 점수가 몇 점 이상이어야 서류에서 유리한가요?',
        '중국 현지 경험을 자소서에 어떻게 녹여내면 좋을까요?',
      ],
    };
  }

  // 3) 중국학 전공자 진출 직무 / 진로 탐색
  if (
    qLower.includes('직무') ||
    qLower.includes('진출') ||
    qLower.includes('탐색')
  ) {
    const bulletItems = verifiedSources.map(
      (src) =>
        `- **${src.jobCategory}** (${src.authorLabel}): ${src.excerpt} [${src.citeNumber}]`
    );
    return {
      answerMarkdown: [
        `우리 학과 선배들이 실제로 진출해 활동 중인 주요 직무와 커리어 경로는 다음과 같습니다.`,
        ``,
        `### 선배들의 주요 진출 분야`,
        ...bulletItems,
        ``,
        `### 공통 준비 전략`,
        `중국어 역량 자체는 기본 전제로 두고, **산업별 실무 언어(무역 용어, 데이터·기획, 재무·리서치, 현지 마케팅 등)**를 결합했을 때 가장 높은 취업 경쟁력을 보였습니다. [1]`,
      ].join('\n'),
      verifiedSources,
      followUpQuestions: [
        '이중전공으로 상경계열을 꼭 선택해야 할까요?',
        '비전공자도 IT 기획(PM) 직무에 취업할 수 있나요?',
        '해외영업 직무는 어학 외에 어떤 역량을 보나요?',
      ],
    };
  }

  // 4) 일반 질문에 대한 기록 기반 종합 답변 생성
  const intro = `우리 학과 선배들이 남긴 **${verifiedSources.length}건의 실제 기록**을 바탕으로 핵심 내용을 정리했습니다. [1]`;
  const points = verifiedSources.map(
    (src, idx) =>
      `${idx + 1}. **${src.jobCategory} · ${src.authorLabel}**: ${
        src.excerpt
      } [${src.citeNumber}]`
  );

  const followUps = [
    `${
      verifiedSources[0]?.jobCategory || '해당'
    } 직무의 서류·면접 준비 팁이 궁금해요.`,
    `중국어 역량 외에 함께 준비하면 좋은 자격증이나 경험은 무엇인가요?`,
    `이 분야 현직 선배에게 직접 질문하려면 어떻게 해야 하나요?`,
  ];

  return {
    answerMarkdown: [
      intro,
      ``,
      `### 선배들의 핵심 조언 요약`,
      ...points,
      ``,
      `아래 **참고한 선배 답변 및 기록**에서 원문 전체를 확인하거나, 관련 현직 선배에게 직접 질문을 남길 수 있습니다.`,
    ].join('\n'),
    verifiedSources,
    followUpQuestions: followUps,
  };
}

export function getUserAskSessions(userId: string): AskConversationSession[] {
  try {
    const raw = localStorage.getItem(ASK_SESSIONS_KEY);
    const all: AskConversationSession[] = raw ? JSON.parse(raw) : [];
    return all
      .filter((s) => s.ownerUserId === userId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return [];
  }
}

export function saveUserAskSession(session: AskConversationSession): void {
  try {
    const raw = localStorage.getItem(ASK_SESSIONS_KEY);
    const all: AskConversationSession[] = raw ? JSON.parse(raw) : [];
    const idx = all.findIndex(
      (s) => s.id === session.id && s.ownerUserId === session.ownerUserId
    );
    if (idx >= 0) {
      all[idx] = session;
    } else {
      all.unshift(session);
    }
    localStorage.setItem(ASK_SESSIONS_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function deleteUserAskSession(userId: string, sessionId: string): void {
  try {
    const raw = localStorage.getItem(ASK_SESSIONS_KEY);
    const all: AskConversationSession[] = raw ? JSON.parse(raw) : [];
    localStorage.setItem(
      ASK_SESSIONS_KEY,
      JSON.stringify(
        all.filter((s) => !(s.ownerUserId === userId && s.id === sessionId))
      )
    );
  } catch {
    // ignore
  }
}

export function getSavedAskLibrary(userId: string): SavedAskLibraryItem[] {
  try {
    const raw = localStorage.getItem(ASK_LIBRARY_KEY);
    const all: SavedAskLibraryItem[] = raw ? JSON.parse(raw) : [];
    return all
      .filter((item) => item.ownerUserId === userId)
      .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  } catch {
    return [];
  }
}

export function saveToAskLibrary(item: SavedAskLibraryItem): void {
  try {
    const raw = localStorage.getItem(ASK_LIBRARY_KEY);
    const all: SavedAskLibraryItem[] = raw ? JSON.parse(raw) : [];
    if (
      !all.some(
        (existing) =>
          existing.id === item.id && existing.ownerUserId === item.ownerUserId
      )
    ) {
      all.unshift(item);
      localStorage.setItem(ASK_LIBRARY_KEY, JSON.stringify(all));
    }
  } catch {
    // ignore
  }
}

export function removeFromAskLibrary(userId: string, itemId: string): void {
  try {
    const raw = localStorage.getItem(ASK_LIBRARY_KEY);
    const all: SavedAskLibraryItem[] = raw ? JSON.parse(raw) : [];
    localStorage.setItem(
      ASK_LIBRARY_KEY,
      JSON.stringify(
        all.filter((i) => !(i.ownerUserId === userId && i.id === itemId))
      )
    );
  } catch {
    // ignore
  }
}
