import { getAllExtendedProfiles } from '../profile/profileStorage';
import type {
  ExtendedCareerProfile,
  CareerJourneyItem,
} from '../profile/profileTypes';
import { getAllPublicRagDocuments } from '../ask/askRetrieval';
import type { RagDocument } from '../ask/askTypes';
import {
  CAREER_CATEGORIES,
  CAREER_CATEGORY_MAP,
  resolveCategoryIdFromJobName,
  type CareerCategoryConfig,
} from './careerMapConfig';

export interface CareerMapFilters {
  query: string;
  departments: string[];
  studentIds: string[];
  categoryIds: string[];
  industries: string[];
  doubleMajors: string[];
  hasOverseasExp: boolean;
  hasInternExp: boolean;
}

export const INITIAL_CAREER_MAP_FILTERS: CareerMapFilters = {
  query: '',
  departments: [],
  studentIds: [],
  categoryIds: [],
  industries: [],
  doubleMajors: [],
  hasOverseasExp: false,
  hasInternExp: false,
};

export interface AlumniMapRecord {
  profile: ExtendedCareerProfile;
  categoryId: string;
  categoryName: string;
  publicCompanyOrIndustry: string;
  publicCompanyOnly: string;
  publicIndustryOnly: string;
  publicJourneys: CareerJourneyItem[];
  hasOverseasExp: boolean;
  hasInternExp: boolean;
  doubleMajorLabel: string;
  isExampleSample?: boolean;
}

export interface CategorySummaryMetrics {
  config: CareerCategoryConfig;
  alumniCount: number;
  percentageOfFiltered: number;
  industries: string[];
  qaCount: number;
  archiveCount: number;
  journeyCount: number;
}

export interface CareerMapSnapshot {
  allAlumni: AlumniMapRecord[];
  filteredAlumni: AlumniMapRecord[];
  totalAlumniCount: number;
  activeFieldCount: number;
  totalIndustryCount: number;
  totalPublicJourneyCount: number;
  categoryMetrics: CategorySummaryMetrics[];
  filterOptions: {
    departments: string[];
    studentIds: string[];
    industries: string[];
    doubleMajors: string[];
  };
  publicDocs: RagDocument[];
  includesSampleData: boolean;
}

// 시연 환경에서 각 직무 분야 탐색이 가능하도록 제공하는 예시 동문 데이터 (실제 프로필과 구분 표기)
const SAMPLE_DEMO_ALUMNI: AlumniMapRecord[] = [
  {
    profile: {
      userId: 'sample-gb-1',
      name: '최민준 (예시)',
      role: '졸업생',
      studentId: '18학번',
      department: '중국외교통상학부',
      currentJob: '해외영업·무역',
      industry: '종합상사·무역',
      company: '글로벌종합상사',
      careerYears: '4년 차',
      headline:
        '[예시] 중화권·동남아 B2B 수출 영업 및 신규 바이어 개발을 담당하고 있습니다.',
      bio: '학부 시절 GTEP 활동과 중국 교환학생 경험을 바탕으로 해외영업 직무에 입사했습니다.',
      jobDescription:
        '중화권 거래선 관리, 수출 계약 조건 협상 및 신규 해외 유통망 발굴',
      expertiseKeywords: ['#해외영업', '#무역실무', '#GTEP', '#B2B협상'],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      jobPreparation: {
        prepPeriod: '8개월',
        certificationsSummary: 'HSK 6급 224점, OPIc IH, 국제무역사 1급',
        internSummary: '중소기업 해외영업팀 인턴 6개월',
        resumeTips:
          '어학 점수 자체보다 바이어 응대와 문제 해결 경험을 구체적 수치로 정리하세요.',
        interviewTips:
          '실제 무역 거래 과정에서 발생할 수 있는 클레임 대처 논리를 준비하면 좋습니다.',
      },
      careerJourney: [
        {
          id: 'sj-gb-1',
          type: '교환학생',
          title: '상하이 현지 교환학생 파견',
          organization: '중국 자매대학',
          startDate: '2020.03',
          endDate: '2020.12',
          description: '현지 경제·무역 수업 수강 및 소비 시장 조사',
          isPublic: true,
        },
        {
          id: 'sj-gb-2',
          type: '대외활동',
          title: 'GTEP 청년무역전문가양성사업단',
          organization: '한국외대 GTEP',
          startDate: '2021.01',
          endDate: '2021.12',
          description: '해외 박람회 부스 운영 및 중화권 바이어 수출 상담',
          isPublic: true,
        },
        {
          id: 'sj-gb-3',
          type: '취업',
          title: '해외영업팀 매니저 입사',
          organization: '글로벌종합상사',
          startDate: '2022.07',
          description: '중화권 소재·소비재 수출 영업 담당',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'global-business',
    categoryName: '해외영업·무역',
    publicCompanyOrIndustry: '글로벌종합상사 (종합상사·무역)',
    publicCompanyOnly: '글로벌종합상사',
    publicIndustryOnly: '종합상사·무역',
    publicJourneys: [
      {
        id: 'sj-gb-1',
        type: '교환학생',
        title: '상하이 현지 교환학생 파견',
        organization: '중국 자매대학',
        startDate: '2020.03',
        endDate: '2020.12',
        description: '현지 경제·무역 수업 수강 및 소비 시장 조사',
        isPublic: true,
      },
      {
        id: 'sj-gb-2',
        type: '대외활동',
        title: 'GTEP 청년무역전문가양성사업단',
        organization: '한국외대 GTEP',
        startDate: '2021.01',
        endDate: '2021.12',
        description: '해외 박람회 부스 운영 및 중화권 바이어 수출 상담',
        isPublic: true,
      },
      {
        id: 'sj-gb-3',
        type: '취업',
        title: '해외영업팀 매니저 입사',
        organization: '글로벌종합상사',
        startDate: '2022.07',
        description: '중화권 소재·소비재 수출 영업 담당',
        isPublic: true,
      },
    ],
    hasOverseasExp: true,
    hasInternExp: true,
    doubleMajorLabel: '국제통상학 이중전공',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-gb-2',
      name: '박도현 (예시)',
      role: '졸업생',
      studentId: '17학번',
      department: '중국언어문화학부',
      currentJob: '해외영업·무역',
      industry: '제조·전자',
      company: '',
      careerYears: '5년 차',
      headline:
        '[예시] 글로벌 부품 제조기업에서 글로벌 소싱 및 SCM 공급망 관리를 맡고 있습니다.',
      bio: '중국 현지 생산 법인과 한국 본사 간 생산 일정·단가 협상을 조율합니다.',
      expertiseKeywords: ['#글로벌소싱', '#SCM', '#해외법인조율'],
      coffeeChatAvailable: false,
      privacy: {
        showCompanyName: false,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-gb-21',
          type: '인턴',
          title: '글로벌 구매·소싱 인턴',
          organization: '전자부품 제조기업',
          startDate: '2021.01',
          endDate: '2021.06',
          description: '중화권 협력사 단가 비교 및 납기 관리 보조',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'global-business',
    categoryName: '해외영업·무역',
    publicCompanyOrIndustry: '제조·전자',
    publicCompanyOnly: '',
    publicIndustryOnly: '제조·전자',
    publicJourneys: [
      {
        id: 'sj-gb-21',
        type: '인턴',
        title: '글로벌 구매·소싱 인턴',
        organization: '전자부품 제조기업',
        startDate: '2021.01',
        endDate: '2021.06',
        description: '중화권 협력사 단가 비교 및 납기 관리 보조',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: '',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-mkt-1',
      name: '임채원 (예시)',
      role: '졸업생',
      studentId: '19학번',
      department: '중국언어문화학부',
      currentJob: '마케팅·브랜딩',
      industry: '뷰티·소비재',
      company: '글로벌뷰티그룹',
      careerYears: '3년 차',
      headline:
        '[예시] 중화권 브랜드 마케팅과 샤오홍슈·더우인 로컬 캠페인을 기획합니다.',
      bio: '학부 시절 SNS 채널 운영과 뷰티 기업 서포터즈 경험을 살려 브랜드 마케터로 성장했습니다.',
      expertiseKeywords: [
        '#브랜드마케팅',
        '#글로벌마케팅',
        '#샤오홍슈',
        '#콘텐츠기획',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      jobPreparation: {
        prepPeriod: '6개월',
        certificationsSummary: 'HSK 6급 215점, GA4 자격증',
        internSummary: '소비재 브랜드 글로벌 마케팅 인턴 5개월',
        resumeTips:
          '직접 기획한 콘텐츠의 조회수·전환율 등 수치 변화를 포트폴리오에 담아보세요.',
      },
      careerJourney: [
        {
          id: 'sj-mkt-1',
          type: '대외활동',
          title: '뷰티 브랜드 글로벌 서포터즈',
          organization: '뷰티 대기업',
          startDate: '2021.03',
          endDate: '2021.08',
          description: '중화권 타깃 숏폼 콘텐츠 기획 및 반응 분석',
          isPublic: true,
        },
        {
          id: 'sj-mkt-2',
          type: '인턴',
          title: '글로벌 브랜드 마케팅 인턴',
          organization: '글로벌뷰티그룹',
          startDate: '2022.01',
          endDate: '2022.06',
          description: '신제품 론칭 캠페인 및 왕홍 시딩 운영 지원',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'marketing-branding',
    categoryName: '마케팅·브랜딩',
    publicCompanyOrIndustry: '글로벌뷰티그룹 (뷰티·소비재)',
    publicCompanyOnly: '글로벌뷰티그룹',
    publicIndustryOnly: '뷰티·소비재',
    publicJourneys: [
      {
        id: 'sj-mkt-1',
        type: '대외활동',
        title: '뷰티 브랜드 글로벌 서포터즈',
        organization: '뷰티 대기업',
        startDate: '2021.03',
        endDate: '2021.08',
        description: '중화권 타깃 숏폼 콘텐츠 기획 및 반응 분석',
        isPublic: true,
      },
      {
        id: 'sj-mkt-2',
        type: '인턴',
        title: '글로벌 브랜드 마케팅 인턴',
        organization: '글로벌뷰티그룹',
        startDate: '2022.01',
        endDate: '2022.06',
        description: '신제품 론칭 캠페인 및 왕홍 시딩 운영 지원',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: '경영학 이중전공',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-mkt-2',
      name: '정유진 (예시)',
      role: '졸업생',
      studentId: '20학번',
      department: '중국외교통상학부',
      currentJob: '마케팅·브랜딩',
      industry: '이커머스',
      company: '',
      careerYears: '2년 차',
      headline:
        '[예시] 크로스보더 이커머스 플랫폼에서 퍼포먼스·CRM 마케팅을 담당합니다.',
      expertiseKeywords: ['#퍼포먼스마케팅', '#이커머스', '#CRM'],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: false,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-mkt-21',
          type: '인턴',
          title: '퍼포먼스 마케팅 인턴',
          organization: '커머스 스타트업',
          startDate: '2023.03',
          endDate: '2023.08',
          description: '광고 소재 A/B 테스트 및 유입 퍼널 분석',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'marketing-branding',
    categoryName: '마케팅·브랜딩',
    publicCompanyOrIndustry: '이커머스',
    publicCompanyOnly: '',
    publicIndustryOnly: '이커머스',
    publicJourneys: [
      {
        id: 'sj-mkt-21',
        type: '인턴',
        title: '퍼포먼스 마케팅 인턴',
        organization: '커머스 스타트업',
        startDate: '2023.03',
        endDate: '2023.08',
        description: '광고 소재 A/B 테스트 및 유입 퍼널 분석',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: '',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-it-2',
      name: '이준호 (예시)',
      role: '졸업생',
      studentId: '18학번',
      department: '중국언어문화학부',
      currentJob: 'IT·기획/PM',
      industry: 'IT 플랫폼',
      company: '테크플랫폼',
      careerYears: '4년 차',
      headline:
        '[예시] 커머스·핀테크 서비스의 프로덕트 매니저(PM)로 결제·정산 UX를 개선합니다.',
      expertiseKeywords: [
        '#프로덕트매니저',
        '#PM',
        '#서비스기획',
        '#데이터기반기획',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-it-21',
          type: '학회',
          title: 'IT 서비스 기획·개발 연합학회',
          organization: '대학생 IT 학회',
          startDate: '2020.09',
          endDate: '2021.06',
          description: '팀 PM으로 앱 MVP 기획 및 실제 스토어 배포',
          isPublic: true,
        },
        {
          id: 'sj-it-22',
          type: '인턴',
          title: '서비스 기획 채용전환형 인턴',
          organization: '테크플랫폼',
          startDate: '2022.01',
          endDate: '2022.04',
          description: '사용자 온보딩 이탈률 분석 및 화면 개편 기획',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'it-pm',
    categoryName: 'IT·기획/PM',
    publicCompanyOrIndustry: '테크플랫폼 (IT 플랫폼)',
    publicCompanyOnly: '테크플랫폼',
    publicIndustryOnly: 'IT 플랫폼',
    publicJourneys: [
      {
        id: 'sj-it-21',
        type: '학회',
        title: 'IT 서비스 기획·개발 연합학회',
        organization: '대학생 IT 학회',
        startDate: '2020.09',
        endDate: '2021.06',
        description: '팀 PM으로 앱 MVP 기획 및 실제 스토어 배포',
        isPublic: true,
      },
      {
        id: 'sj-it-22',
        type: '인턴',
        title: '서비스 기획 채용전환형 인턴',
        organization: '테크플랫폼',
        startDate: '2022.01',
        endDate: '2022.04',
        description: '사용자 온보딩 이탈률 분석 및 화면 개편 기획',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: '소프트웨어 융합 부전공',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-fin-1',
      name: '한지우 (예시)',
      role: '졸업생',
      studentId: '16학번',
      department: '중국외교통상학부',
      currentJob: '금융·컨설팅',
      industry: '전략컨설팅',
      company: '글로벌전략컨설팅',
      careerYears: '6년 차',
      headline:
        '[예시] 소비재·테크 기업의 중화권 진출 전략 및 신사업 타당성 컨설팅을 수행합니다.',
      expertiseKeywords: [
        '#전략컨설팅',
        '#중국산업리서치',
        '#RA인턴',
        '#시장진입전략',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      jobPreparation: {
        prepPeriod: '10개월',
        certificationsSummary: 'HSK 6급 238점, 재경관리사',
        internSummary: '전략컨설팅 펌 RA 인턴 2회',
        resumeTips:
          '중국 원문 산업 리포트를 해석해 인사이트를 도출한 프로젝트 경험을 강조하세요.',
      },
      careerJourney: [
        {
          id: 'sj-fin-1',
          type: '교환학생',
          title: '베이징 현지 교환학생',
          organization: '중국 주요 대학',
          startDate: '2018.09',
          endDate: '2019.06',
          description: '중국 경제정책 및 플랫폼 산업 리서치',
          isPublic: true,
        },
        {
          id: 'sj-fin-2',
          type: '인턴',
          title: '전략컨설팅 RA(리서치 어시스턴트) 인턴',
          organization: '글로벌전략컨설팅',
          startDate: '2020.01',
          endDate: '2020.05',
          description: '동아시아 공급망 분석 및 전문가 인터뷰 정리',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'finance-consulting',
    categoryName: '금융·컨설팅',
    publicCompanyOrIndustry: '글로벌전략컨설팅 (전략컨설팅)',
    publicCompanyOnly: '글로벌전략컨설팅',
    publicIndustryOnly: '전략컨설팅',
    publicJourneys: [
      {
        id: 'sj-fin-1',
        type: '교환학생',
        title: '베이징 현지 교환학생',
        organization: '중국 주요 대학',
        startDate: '2018.09',
        endDate: '2019.06',
        description: '중국 경제정책 및 플랫폼 산업 리서치',
        isPublic: true,
      },
      {
        id: 'sj-fin-2',
        type: '인턴',
        title: '전략컨설팅 RA(리서치 어시스턴트) 인턴',
        organization: '글로벌전략컨설팅',
        startDate: '2020.01',
        endDate: '2020.05',
        description: '동아시아 공급망 분석 및 전문가 인터뷰 정리',
        isPublic: true,
      },
    ],
    hasOverseasExp: true,
    hasInternExp: true,
    doubleMajorLabel: '경제학 이중전공',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-lang-1',
      name: '송하은 (예시)',
      role: '졸업생',
      studentId: '18학번',
      department: '중국언어문화학부',
      currentJob: '통번역·외교',
      industry: '콘텐츠·미디어',
      company: '글로벌콘텐츠스튜디오',
      careerYears: '4년 차',
      headline:
        '[예시] OTT 드라마·웹툰 IP의 중화권 로컬라이징 총괄 및 인하우스 통번역을 맡고 있습니다.',
      expertiseKeywords: [
        '#통번역',
        '#콘텐츠로컬라이징',
        '#OTT현지화',
        '#인하우스통역',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-lang-1',
          type: '교환학생',
          title: '중국 어학·번역 심화 교환학생',
          organization: '중국 자매대학',
          startDate: '2020.03',
          endDate: '2020.12',
          description: '한중 영상 번역 및 현대 중국어 구어 표현 연구',
          isPublic: true,
        },
        {
          id: 'sj-lang-2',
          type: '대외활동',
          title: '국제영화제 한중 통역·의전 서포터즈',
          organization: '국제영화제 조직위',
          startDate: '2021.09',
          endDate: '2021.10',
          description: '중화권 초청 감독 GV 순차통역 및 공식 의전 수행',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'language-diplomacy',
    categoryName: '통번역·외교',
    publicCompanyOrIndustry: '글로벌콘텐츠스튜디오 (콘텐츠·미디어)',
    publicCompanyOnly: '글로벌콘텐츠스튜디오',
    publicIndustryOnly: '콘텐츠·미디어',
    publicJourneys: [
      {
        id: 'sj-lang-1',
        type: '교환학생',
        title: '중국 어학·번역 심화 교환학생',
        organization: '중국 자매대학',
        startDate: '2020.03',
        endDate: '2020.12',
        description: '한중 영상 번역 및 현대 중국어 구어 표현 연구',
        isPublic: true,
      },
      {
        id: 'sj-lang-2',
        type: '대외활동',
        title: '국제영화제 한중 통역·의전 서포터즈',
        organization: '국제영화제 조직위',
        startDate: '2021.09',
        endDate: '2021.10',
        description: '중화권 초청 감독 GV 순차통역 및 공식 의전 수행',
        isPublic: true,
      },
    ],
    hasOverseasExp: true,
    hasInternExp: false,
    doubleMajorLabel: '',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-ai-1',
      name: '강태윤 (예시)',
      role: '졸업생',
      studentId: '19학번',
      department: '중국언어문화학부',
      currentJob: 'AI·데이터',
      industry: 'AI·소프트웨어',
      company: 'AI언어테크',
      careerYears: '3년 차',
      headline:
        '[예시] 다국어 LLM(대규모 언어모델) 한국어·중국어 품질 평가 및 데이터 파이프라인을 설계합니다.',
      expertiseKeywords: [
        '#AI언어데이터',
        '#LLM평가',
        '#SQL',
        '#Python데이터분석',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      jobPreparation: {
        prepPeriod: '9개월',
        certificationsSummary: 'SQLD, ADsP, HSK 6급',
        internSummary: 'AI 스타트업 다국어 데이터 구축 인턴 4개월',
      },
      careerJourney: [
        {
          id: 'sj-ai-1',
          type: '이중전공',
          title: 'AI융합·데이터사이언스 이중전공 이수',
          organization: '한국외국어대학교',
          startDate: '2021.03',
          endDate: '2023.02',
          description: 'Python, 데이터베이스, 자연어처리 기초 수강',
          isPublic: true,
        },
        {
          id: 'sj-ai-2',
          type: '인턴',
          title: 'AI 언어 데이터·프롬프트 평가 인턴',
          organization: 'AI언어테크',
          startDate: '2022.09',
          endDate: '2022.12',
          description: '한중 다국어 생성형 AI 응답 정확도 벤치마크 설계',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'tech-data',
    categoryName: 'AI·데이터',
    publicCompanyOrIndustry: 'AI언어테크 (AI·소프트웨어)',
    publicCompanyOnly: 'AI언어테크',
    publicIndustryOnly: 'AI·소프트웨어',
    publicJourneys: [
      {
        id: 'sj-ai-1',
        type: '이중전공',
        title: 'AI융합·데이터사이언스 이중전공 이수',
        organization: '한국외국어대학교',
        startDate: '2021.03',
        endDate: '2023.02',
        description: 'Python, 데이터베이스, 자연어처리 기초 수강',
        isPublic: true,
      },
      {
        id: 'sj-ai-2',
        type: '인턴',
        title: 'AI 언어 데이터·프롬프트 평가 인턴',
        organization: 'AI언어테크',
        startDate: '2022.09',
        endDate: '2022.12',
        description: '한중 다국어 생성형 AI 응답 정확도 벤치마크 설계',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: 'AI융합·데이터 이중전공',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-acad-1',
      name: '윤서현 (예시)',
      role: '졸업생',
      studentId: '17학번',
      department: '중국외교통상학부',
      currentJob: '대학원·유학',
      industry: '학술·연구기관',
      company: '중국 주요 대학원 석사 졸업',
      careerYears: '연구직 2년 차',
      headline:
        '[예시] 중국 정부 장학금(CSC)으로 베이징 소재 대학원 국제관계학 석사를 마치고 연구기관에서 근무 중입니다.',
      expertiseKeywords: [
        '#중국대학원유학',
        '#CSC장학금',
        '#국제관계연구',
        '#지역학',
      ],
      coffeeChatAvailable: true,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-acad-1',
          type: '교환학생',
          title: '베이징 자매대학 교환학생',
          organization: '중국 자매대학',
          startDate: '2019.09',
          endDate: '2020.06',
          description: '현지 대학원 세미나 청강 및 지도교수 컨택',
          isPublic: true,
        },
        {
          id: 'sj-acad-2',
          type: '대학원',
          title: '국제관계학 석사 과정 진학 (CSC 장학생)',
          organization: '중국 주요 대학원',
          startDate: '2021.09',
          endDate: '2023.07',
          description: '동아시아 통상·외교 정책 석사 논문 집필',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'academia',
    categoryName: '대학원·유학',
    publicCompanyOrIndustry: '중국 주요 대학원 석사 졸업 (학술·연구기관)',
    publicCompanyOnly: '중국 주요 대학원 석사 졸업',
    publicIndustryOnly: '학술·연구기관',
    publicJourneys: [
      {
        id: 'sj-acad-1',
        type: '교환학생',
        title: '베이징 자매대학 교환학생',
        organization: '중국 자매대학',
        startDate: '2019.09',
        endDate: '2020.06',
        description: '현지 대학원 세미나 청강 및 지도교수 컨택',
        isPublic: true,
      },
      {
        id: 'sj-acad-2',
        type: '대학원',
        title: '국제관계학 석사 과정 진학 (CSC 장학생)',
        organization: '중국 주요 대학원',
        startDate: '2021.09',
        endDate: '2023.07',
        description: '동아시아 통상·외교 정책 석사 논문 집필',
        isPublic: true,
      },
    ],
    hasOverseasExp: true,
    hasInternExp: false,
    doubleMajorLabel: '',
    isExampleSample: true,
  },
  {
    profile: {
      userId: 'sample-etc-1',
      name: '조현우 (예시)',
      role: '졸업생',
      studentId: '18학번',
      department: '중국언어문화학부',
      currentJob: '기타',
      industry: '엔터테인먼트·IP',
      company: '글로벌엔터테인먼트',
      careerYears: '4년 차',
      headline:
        '[예시] 글로벌 아티스트 IP 중화권 투어 및 현지 파트너십·HR 운영을 담당하고 있습니다.',
      expertiseKeywords: [
        '#글로벌IP비즈니스',
        '#엔터테인먼트',
        '#해외법인운영',
      ],
      coffeeChatAvailable: false,
      privacy: {
        showCompanyName: true,
        showDepartmentAndId: true,
        showDetailedBio: true,
        showCareerJourney: true,
      },
      careerJourney: [
        {
          id: 'sj-etc-1',
          type: '인턴',
          title: '글로벌 사업운영 인턴',
          organization: '엔터테인먼트 기업',
          startDate: '2021.07',
          endDate: '2021.12',
          description:
            '중화권 팬덤 커뮤니티 동향 및 현지 제휴사 커뮤니케이션 지원',
          isPublic: true,
        },
      ],
    } as ExtendedCareerProfile,
    categoryId: 'others',
    categoryName: '기타',
    publicCompanyOrIndustry: '글로벌엔터테인먼트 (엔터테인먼트·IP)',
    publicCompanyOnly: '글로벌엔터테인먼트',
    publicIndustryOnly: '엔터테인먼트·IP',
    publicJourneys: [
      {
        id: 'sj-etc-1',
        type: '인턴',
        title: '글로벌 사업운영 인턴',
        organization: '엔터테인먼트 기업',
        startDate: '2021.07',
        endDate: '2021.12',
        description:
          '중화권 팬덤 커뮤니티 동향 및 현지 제휴사 커뮤니케이션 지원',
        isPublic: true,
      },
    ],
    hasOverseasExp: false,
    hasInternExp: true,
    doubleMajorLabel: '',
    isExampleSample: true,
  },
];

function detectOverseasExperience(p: ExtendedCareerProfile): boolean {
  const journeyMatch = (p.careerJourney || []).some(
    (j) =>
      j.isPublic &&
      (j.type === '교환학생' ||
        j.type === '해외연수' ||
        j.title.includes('교환학생') ||
        j.title.includes('어학연수') ||
        j.organization.includes('대학'))
  );
  if (journeyMatch) return true;
  const text = `${p.bio || ''} ${p.headline || ''} ${(
    p.expertiseKeywords || []
  ).join(' ')}`;
  return (
    text.includes('교환학생') ||
    text.includes('해외연수') ||
    text.includes('현지')
  );
}

function detectInternExperience(p: ExtendedCareerProfile): boolean {
  const journeyMatch = (p.careerJourney || []).some(
    (j) => j.isPublic && (j.type === '인턴' || j.title.includes('인턴'))
  );
  if (journeyMatch) return true;
  const prepText = p.jobPreparation?.internSummary || '';
  return prepText.trim().length > 0 && !prepText.includes('없음');
}

function extractDoubleMajor(p: ExtendedCareerProfile): string {
  const dm = (p as ExtendedCareerProfile & { doubleMajor?: string })
    .doubleMajor;
  if (dm && dm.trim()) return dm.trim();
  const journeyMajor = (p.careerJourney || []).find(
    (j) =>
      j.isPublic &&
      (j.type === '이중전공' ||
        j.title.includes('이중전공') ||
        j.title.includes('부전공'))
  );
  if (journeyMajor) return journeyMajor.title;
  return '';
}

export function buildCareerMapSnapshot(
  filters: CareerMapFilters
): CareerMapSnapshot {
  const profilesMap = getAllExtendedProfiles();
  const publicDocs = getAllPublicRagDocuments();

  // 중복 없는 공개 졸업생 동문 프로필 집계 (실제 프로필 + 시연용 예시 샘플 결합)
  const uniqueAlumniMap = new Map<string, AlumniMapRecord>();

  for (const p of Object.values(profilesMap)) {
    if (p.role !== '졸업생') continue;
    if (uniqueAlumniMap.has(p.userId)) continue;

    const categoryId = resolveCategoryIdFromJobName(p.currentJob);
    const catConfig =
      CAREER_CATEGORY_MAP[categoryId] || CAREER_CATEGORY_MAP['others'];
    const showCompany = Boolean(
      p.privacy?.showCompanyName && p.company?.trim()
    );
    const publicCompanyOnly = showCompany ? p.company!.trim() : '';
    const publicIndustryOnly = (p.industry || '').trim();
    const publicCompanyOrIndustry = showCompany
      ? `${publicCompanyOnly}${
          publicIndustryOnly ? ` (${publicIndustryOnly})` : ''
        }`
      : publicIndustryOnly || '산업 비공개';

    const publicJourneys =
      p.privacy?.showCareerJourney && Array.isArray(p.careerJourney)
        ? p.careerJourney.filter((j) => j.isPublic)
        : [];

    uniqueAlumniMap.set(p.userId, {
      profile: p,
      categoryId,
      categoryName: catConfig.name,
      publicCompanyOrIndustry,
      publicCompanyOnly,
      publicIndustryOnly,
      publicJourneys,
      hasOverseasExp: detectOverseasExperience(p),
      hasInternExp: detectInternExperience(p),
      doubleMajorLabel: extractDoubleMajor(p),
      isExampleSample: false,
    });
  }

  // 시연 환경에서 모든 직무 카테고리의 탐색 사례를 보여주기 위한 예시 동문 보강
  for (const sample of SAMPLE_DEMO_ALUMNI) {
    if (!uniqueAlumniMap.has(sample.profile.userId)) {
      uniqueAlumniMap.set(sample.profile.userId, sample);
    }
  }

  const allAlumni = Array.from(uniqueAlumniMap.values());

  // 필터 선택지 추출 (공개 데이터 기준)
  const deptSet = new Set<string>();
  const studentIdSet = new Set<string>();
  const industrySet = new Set<string>();
  const doubleMajorSet = new Set<string>();

  for (const a of allAlumni) {
    if (
      a.profile.privacy?.showDepartmentAndId !== false &&
      a.profile.department
    ) {
      deptSet.add(a.profile.department);
    }
    if (a.profile.studentId) {
      studentIdSet.add(a.profile.studentId);
    }
    if (a.publicIndustryOnly) {
      industrySet.add(a.publicIndustryOnly);
    }
    if (a.doubleMajorLabel) {
      doubleMajorSet.add(a.doubleMajorLabel);
    }
  }

  // 검색어 및 다중 필터 적용
  const q = filters.query.trim().toLowerCase();

  const filteredAlumni = allAlumni.filter((item) => {
    if (
      filters.departments.length > 0 &&
      !filters.departments.includes(item.profile.department || '')
    ) {
      return false;
    }
    if (
      filters.studentIds.length > 0 &&
      !filters.studentIds.includes(item.profile.studentId || '')
    ) {
      return false;
    }
    if (
      filters.categoryIds.length > 0 &&
      !filters.categoryIds.includes(item.categoryId)
    ) {
      return false;
    }
    if (
      filters.industries.length > 0 &&
      !filters.industries.includes(item.publicIndustryOnly)
    ) {
      return false;
    }
    if (
      filters.doubleMajors.length > 0 &&
      !filters.doubleMajors.includes(item.doubleMajorLabel)
    ) {
      return false;
    }
    if (filters.hasOverseasExp && !item.hasOverseasExp) {
      return false;
    }
    if (filters.hasInternExp && !item.hasInternExp) {
      return false;
    }

    if (!q) return true;

    const catConfig = CAREER_CATEGORY_MAP[item.categoryId];
    const subRoleText = (catConfig?.subRoles || [])
      .map((sr) => `${sr.name} ${sr.englishName}`)
      .join(' ');

    const searchable = [
      item.categoryName,
      item.profile.currentJob || '',
      subRoleText,
      item.publicIndustryOnly,
      item.publicCompanyOnly,
      item.profile.name || '',
      item.profile.headline || '',
      ...(item.profile.expertiseKeywords || []),
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(q);
  });

  // 전체 상단 통계 집계
  const allIndustries = new Set<string>();
  let totalPublicJourneyCount = 0;
  for (const a of allAlumni) {
    if (a.publicIndustryOnly) allIndustries.add(a.publicIndustryOnly);
    totalPublicJourneyCount += a.publicJourneys.length;
  }

  const activeFieldIds = new Set(allAlumni.map((a) => a.categoryId));

  // 직무별 메트릭 집계
  const filteredTotal = filteredAlumni.length;
  const categoryMetrics: CategorySummaryMetrics[] = CAREER_CATEGORIES.map(
    (config) => {
      const members = filteredAlumni.filter(
        (a) => a.categoryId === config.categoryId
      );
      const catIndustries = Array.from(
        new Set(members.map((m) => m.publicIndustryOnly).filter(Boolean))
      );

      const catDocs = publicDocs.filter(
        (d) => resolveCategoryIdFromJobName(d.jobCategory) === config.categoryId
      );
      const qaCount = catDocs.filter(
        (d) => d.sourceType === '선배 답변'
      ).length;
      const archiveCount = catDocs.filter(
        (d) =>
          d.sourceType === '학과 멘토링' || d.sourceType === '동문·직무 특강'
      ).length;
      const journeyCount = members.reduce(
        (acc, m) => acc + m.publicJourneys.length,
        0
      );

      return {
        config,
        alumniCount: members.length,
        percentageOfFiltered:
          filteredTotal > 0
            ? Math.round((members.length / filteredTotal) * 100)
            : 0,
        industries: catIndustries,
        qaCount,
        archiveCount,
        journeyCount,
      };
    }
  );

  return {
    allAlumni,
    filteredAlumni,
    totalAlumniCount: allAlumni.length,
    activeFieldCount: activeFieldIds.size,
    totalIndustryCount: allIndustries.size,
    totalPublicJourneyCount,
    categoryMetrics,
    filterOptions: {
      departments: Array.from(deptSet).sort(),
      studentIds: Array.from(studentIdSet).sort(),
      industries: Array.from(industrySet).sort(),
      doubleMajors: Array.from(doubleMajorSet).sort(),
    },
    publicDocs,
    includesSampleData: true,
  };
}

// 준비 가이드: 실제 선배 답변·기록에서 역량 언급 건수 집계 (동일 기록 내 중복 제외)
export function aggregateCompetencyMentions(
  config: CareerCategoryConfig,
  alumniRecords: AlumniMapRecord[],
  publicDocs: RagDocument[]
): {
  mentions: Record<string, number>;
  hasSufficientData: boolean;
  totalSourceRecords: number;
} {
  const catDocs = publicDocs.filter(
    (d) => resolveCategoryIdFromJobName(d.jobCategory) === config.categoryId
  );
  const catAlumni = alumniRecords.filter(
    (a) => a.categoryId === config.categoryId
  );

  const uniqueRecords: { id: string; text: string }[] = [];
  for (const d of catDocs) {
    uniqueRecords.push({ id: `doc-${d.id}`, text: `${d.title} ${d.fullText}` });
  }
  for (const a of catAlumni) {
    const p = a.profile;
    const text = [
      p.headline || '',
      p.jobDescription || '',
      ...(p.expertiseKeywords || []),
      p.jobPreparation?.certificationsSummary || '',
      p.jobPreparation?.internSummary || '',
      p.jobPreparation?.resumeTips || '',
      p.jobPreparation?.interviewTips || '',
      p.messageToJuniors || '',
    ].join(' ');
    uniqueRecords.push({ id: `alumni-${p.userId}`, text });
  }

  const mentions: Record<string, number> = {};
  for (const comp of config.competencies) {
    let count = 0;
    for (const rec of uniqueRecords) {
      const lower = rec.text.toLowerCase();
      if (comp.matchKeywords.some((kw) => lower.includes(kw.toLowerCase()))) {
        count += 1;
      }
    }
    mentions[comp.id] = count;
  }

  const maxCount = Math.max(0, ...Object.values(mentions));
  return {
    mentions,
    hasSufficientData: uniqueRecords.length >= 2 && maxCount >= 1,
    totalSourceRecords: uniqueRecords.length,
  };
}
