import {
  Globe,
  Megaphone,
  Layers,
  ChartNoAxesCombined,
  Landmark,
  Languages,
  Cpu,
  GraduationCap,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';

export interface SubRoleItem {
  id: string;
  name: string;
  englishName: string;
  description: string;
  keywords: string[];
}

export interface CompetencyConfig {
  id: string;
  name: string;
  description: string;
  matchKeywords: string[];
}

export interface CertificationConfig {
  name: string;
  description: string;
  usage: string;
  seniorTip?: string;
}

export interface RecommendedActivityConfig {
  type:
    | '이중전공 및 부전공'
    | '교환학생'
    | '해외연수'
    | '인턴'
    | '대외활동'
    | '교내 활동'
    | '학회 및 동아리'
    | '공모전'
    | '개인 프로젝트'
    | '창업 경험';
  title: string;
  description: string;
}

export interface GradeGuideStep {
  grade: '1학년' | '2학년' | '3학년' | '4학년';
  stageTitle: string;
  items: string[];
}

export interface CareerCategoryConfig {
  categoryId: string;
  name: string;
  englishName: string;
  color: string;
  backgroundColor: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  subRoles: SubRoleItem[];
  majorConnections: {
    title: string;
    description: string;
  }[];
  competencies: CompetencyConfig[];
  certifications: CertificationConfig[];
  recommendedActivities: RecommendedActivityConfig[];
  gradeGuides: GradeGuideStep[];
}

export const CAREER_CATEGORIES: CareerCategoryConfig[] = [
  {
    categoryId: 'global-business',
    name: '해외영업·무역',
    englishName: 'GLOBAL BUSINESS',
    color: '#1D4ED8',
    backgroundColor: '#EFF6FF',
    icon: Globe,
    tagline: '언어와 시장 감각으로 글로벌 비즈니스의 최전선을 연결하다.',
    description:
      '해외영업·무역은 중화권 및 글로벌 바이어를 발굴하고 수출입 계약, 현지 유통 채널 관리, 해외 사업 확장을 주도하는 직무입니다.',
    subRoles: [
      {
        id: 'overseas-sales',
        name: '해외영업',
        englishName: 'Overseas Sales',
        description: '해외 거래선 발굴, 바이어 협상, 수출 목표 및 매출 관리',
        keywords: ['해외영업', '바이어', '수출', 'B2B'],
      },
      {
        id: 'trade-ops',
        name: '무역사무',
        englishName: 'Trade Operations',
        description:
          '수출입 통관, 선적 서류(B/L, L/C) 관리 및 물류 프로세스 운영',
        keywords: ['무역', '통관', '선적', '물류'],
      },
      {
        id: 'global-bd',
        name: '글로벌 사업개발',
        englishName: 'Global Business Development',
        description: '신규 해외 시장 진출 전략 수립 및 현지 파트너사 제휴 추진',
        keywords: ['사업개발', '글로벌', '파트너십', '현지화'],
      },
      {
        id: 'market-research',
        name: '해외시장 조사',
        englishName: 'Global Market Research',
        description: '중화권 산업 동향, 경쟁사 가격·유통 구조 분석',
        keywords: ['시장조사', '리서치', '중화권'],
      },
      {
        id: 'global-sourcing',
        name: '글로벌 소싱',
        englishName: 'Global Sourcing',
        description: '해외 제조사·공급망 발굴, 단가 협상 및 품질 관리',
        keywords: ['소싱', '공급망', 'SCM', '구매'],
      },
    ],
    majorConnections: [
      {
        title: '중국어 및 글로벌 비즈니스 커뮤니케이션',
        description:
          '현지 바이어 및 파트너사와의 계약 협상과 실무 조율을 직접 수행할 수 있습니다.',
      },
      {
        title: '중화권 상거래 문화와 지역 이해',
        description:
          '단순 번역을 넘어 중국 내수·수출입 비즈니스 관행과 의사결정 구조를 파악해 신뢰를 구축합니다.',
      },
      {
        title: '해외 파트너십 및 공급망 구축',
        description:
          '중국 현지 제조사·유통사와 국내 본사 간의 가교 역할을 수행합니다.',
      },
    ],
    competencies: [
      {
        id: 'lang-comm',
        name: '외국어 및 커뮤니케이션',
        description:
          '중국어·영어 기반 비즈니스 협상, 이메일 및 현지 파트너 응대 역량',
        matchKeywords: [
          'HSK',
          '어학',
          '회화',
          '중국어',
          '영어',
          '커뮤니케이션',
          '바이어',
        ],
      },
      {
        id: 'overseas-analysis',
        name: '해외시장 분석',
        description:
          '국가별 소비 트렌드, 규제 환경 및 수출 유망 품목을 도출하는 분석력',
        matchKeywords: ['시장', '리서치', '현지', '분석', '트렌드'],
      },
      {
        id: 'trade-practice',
        name: '무역 실무 이해',
        description:
          '인코텀즈, 결제 방식(L/C, T/T), 통관 및 물류 흐름에 대한 기본 지식',
        matchKeywords: ['무역', '수출', '국제무역사', '통관', '물류', 'GTEP'],
      },
      {
        id: 'negotiation',
        name: '협상 및 영업 능력',
        description:
          '거래 조건 조율, 문제 상황 대처 및 장기 거래처 관계 유지 역량',
        matchKeywords: ['영업', '협상', '제안', '거래선', '고객'],
      },
      {
        id: 'data-utilization',
        name: '데이터 분석 및 활용',
        description:
          '엑셀·ERP를 활용한 매출 손익 계산, 재고 및 선적 일정 관리 역량',
        matchKeywords: ['데이터', '엑셀', '손익', '지표', '관리'],
      },
    ],
    certifications: [
      {
        name: 'HSK 6급',
        description: '중국어 상급 의사소통 및 비즈니스 독해·작문 역량 증빙',
        usage: '중화권 해외영업·소싱 직무 지원 시 서류 어학 기준 충족에 활용',
        seniorTip:
          '6급 200점 이상 확보 후에는 점수 갱신보다 실무 경험과 영어 회화를 병행하는 편이 유리합니다.',
      },
      {
        name: 'TOEIC / OPIc',
        description: '글로벌 공통 비즈니스 영어 독해 및 회화 역량 지표',
        usage:
          '동남아·미주·유럽 등 다국적 거래선 및 본사 영문 보고서 작성에 활용',
      },
      {
        name: '국제무역사 1급',
        description:
          '무역규범, 무역결제, 무역계약 및 무역영어 전반을 다루는 자격',
        usage:
          '비상경 전공자가 무역 실무 용어와 프로세스를 체계적으로 익히는 데 유용',
      },
      {
        name: '무역영어 1급',
        description: '영문 무역 서신 작성 및 무역 실무 용어 해석 능력 평가',
        usage: '해외 바이어와의 영문 계약서·인보이스 검토 기초 역량으로 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '교환학생',
        title: '중국 교환학생 및 해외연수',
        description:
          '현지 언어 몰입과 더불어 중국 소비 시장과 유통 환경을 직접 체감하는 경험',
      },
      {
        type: '대외활동',
        title: 'GTEP 및 무역 관련 대외활동',
        description:
          '청년무역전문가양성사업단(GTEP) 등을 통해 중소기업 해외 박람회·수출 상담 실무 경험',
      },
      {
        type: '인턴',
        title: '해외영업·무역 인턴',
        description:
          '종합상사·제조기업 해외영업팀에서 샘플 발송, 바이어 응대, 시장 조사를 수행하는 경험',
      },
      {
        type: '학회 및 동아리',
        title: '글로벌 기업 분석 프로젝트',
        description:
          '특정 산업의 해외 진출 사례와 공급망 구조를 팀 단위로 조사·발표하는 활동',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '어학 기초 및 산업 탐색',
        items: [
          '중국어 회화 및 기초 독해 실력 다지기',
          '종합상사·제조·소비재 등 주요 수출 산업 구조 살펴보기',
          '선배들의 커리어 여정을 읽으며 관심 국가·품목 탐색하기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '어학 완성 및 실무 기초 학습',
        items: [
          'HSK 6급 및 영어 회화(OPIc/토익스피킹) 성적 확보',
          '국제무역사·무역영어 학습으로 무역 프로세스 이해하기',
          '교환학생 또는 해외 시장조사 프로젝트 참여 검토하기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '실무 경험 축적',
        items: [
          'GTEP, 코트라(KOTRA) 서포터즈, 무역 관련 대외활동 참여',
          '해외영업·무역사무·글로벌 소싱 직무 인턴 지원',
          '현직 선배에게 실제 바이어 응대 및 직무 적합성 질문하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '지원 전략 구체화 및 취업 준비',
        items: [
          '지원 기업의 주력 수출 품목과 중화권·글로벌 사업 현황 분석',
          '협상·문제해결·이문화 소통 경험을 중심으로 자기소개서 정리',
          '모의 면접 및 영어·중국어 직무 면접 대비',
        ],
      },
    ],
  },
  {
    categoryId: 'marketing-branding',
    name: '마케팅·브랜딩',
    englishName: 'MARKETING',
    color: '#BE185D',
    backgroundColor: '#FDF2F8',
    icon: Megaphone,
    tagline: '소비자의 맥락을 읽고, 브랜드의 이야기를 시장에 연결하다.',
    description:
      '마케팅·브랜딩은 타깃 소비자의 니즈를 분석해 브랜드 정체성을 구축하고, 콘텐츠·퍼포먼스 캠페인으로 제품과 고객을 연결하는 분야입니다.',
    subRoles: [
      {
        id: 'brand-marketing',
        name: '브랜드 마케팅',
        englishName: 'Brand Marketing',
        description:
          '브랜드 포지셔닝 수립, 신제품 론칭 캠페인 및 IMC 전략 실행',
        keywords: ['브랜드', '브랜딩', '캠페인', '론칭'],
      },
      {
        id: 'content-marketing',
        name: '콘텐츠 마케팅',
        englishName: 'Content Marketing',
        description: 'SNS 채널 운영, 영상·에디토리얼 콘텐츠 기획 및 팬덤 구축',
        keywords: ['콘텐츠', 'SNS', '샤오홍슈', '인스타그램'],
      },
      {
        id: 'performance-marketing',
        name: '퍼포먼스 마케팅',
        englishName: 'Performance Marketing',
        description: '광고 매체 집행, 전환율(ROAS/CAC) 분석 및 그로스 실험',
        keywords: ['퍼포먼스', '광고', 'GA4', '데이터'],
      },
      {
        id: 'global-marketing',
        name: '글로벌 마케팅',
        englishName: 'Global Marketing',
        description:
          '중화권 및 해외 시장 로컬라이징 캠페인 및 현지 인플루언서(왕홍) 협업',
        keywords: ['글로벌마케팅', '중화권', '왕홍', '현지화'],
      },
      {
        id: 'pr-comms',
        name: '광고 및 PR',
        englishName: 'Advertising & PR',
        description: '언론 홍보, 브랜드 이슈 관리 및 대외 커뮤니케이션 기획',
        keywords: ['PR', '홍보', '커뮤니케이션', '광고'],
      },
    ],
    majorConnections: [
      {
        title: '중화권 Z세대 소비 트렌드 및 플랫폼 이해',
        description:
          '샤오홍슈, 더우인, 비리비리 등 현지 플랫폼의 콘텐츠 문법과 밈을 정확히 해석할 수 있습니다.',
      },
      {
        title: '로컬라이징 브랜드 스토리텔링',
        description:
          '직역을 넘어 현지 소비자의 정서와 문화적 맥락에 맞는 브랜드 메시지를 설계합니다.',
      },
      {
        title: '글로벌 크로스보더 커머스 운영',
        description:
          '티몰 글로벌 등 해외 직구·역직구 채널의 프로모션과 고객 반응을 직접 분석합니다.',
      },
    ],
    competencies: [
      {
        id: 'consumer-analysis',
        name: '소비자 및 시장 분석',
        description:
          '타깃 고객의 페인포인트와 경쟁 브랜드 포지셔닝을 도출하는 역량',
        matchKeywords: ['소비자', '시장', '트렌드', '타깃', '뷰티', '소비재'],
      },
      {
        id: 'content-planning',
        name: '콘텐츠 기획',
        description:
          '채널 특성에 맞는 카피라이팅, 비주얼 콘셉트 및 스토리텔링 기획력',
        matchKeywords: [
          '콘텐츠',
          'SNS',
          '기획',
          '샤오홍슈',
          '채널',
          '서포터즈',
        ],
      },
      {
        id: 'brand-strategy',
        name: '브랜드 전략 수립',
        description:
          '제품의 핵심 가치를 일관된 브랜드 경험과 캠페인으로 설계하는 능력',
        matchKeywords: ['브랜드', '브랜딩', '캠페인', '포지셔닝'],
      },
      {
        id: 'marketing-analytics',
        name: '데이터 기반 성과 분석',
        description:
          '유입·전환·재구매 지표를 해석해 캠페인 효율을 개선하는 분석 역량',
        matchKeywords: ['데이터', 'GA4', 'SQL', '분석', '지표', '성과'],
      },
      {
        id: 'cross-comm',
        name: '커뮤니케이션 능력',
        description:
          '디자이너, MD, 해외 법인 및 대행사와 원활하게 협업하는 조율 역량',
        matchKeywords: ['커뮤니케이션', '협업', '조율', '어학'],
      },
    ],
    certifications: [
      {
        name: 'GA4 (Google Analytics) 자격증',
        description:
          '웹·앱 사용자 유입 경로 및 전환 데이터 분석 도구 활용 역량',
        usage:
          '콘텐츠·퍼포먼스 마케팅 성과 측정 및 데이터 기반 개선 근거 제시에 활용',
      },
      {
        name: 'HSK 6급',
        description:
          '중화권 시장 조사 및 현지 SNS 채널 모니터링을 위한 어학 역량',
        usage:
          'K-뷰티·패션·소비재 기업의 중화권 브랜드 마케팅 직무에서 강점으로 활용',
      },
      {
        name: 'ADsP (데이터분석 준전문가)',
        description:
          '데이터 분석 기획 및 기초 통계 해석 역량을 검증하는 국가공인 자격',
        usage:
          '마케팅 데이터 해석 및 고객 세그먼트 분석 역량을 보완하는 용도로 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '개인 프로젝트',
        title: 'SNS 계정 및 콘텐츠 채널 직접 운영',
        description:
          '인스타그램·샤오홍슈·블로그 계정을 직접 기획·운영하며 도달률과 반응을 실험한 경험',
      },
      {
        type: '대외활동',
        title: '소비재·뷰티·콘텐츠 기업 서포터즈',
        description:
          '실제 브랜드의 신제품 홍보 미션을 수행하고 소비자 피드백을 리포트로 정리하는 활동',
      },
      {
        type: '공모전',
        title: '마케팅·광고 기획 공모전',
        description:
          '시장 조사부터 타깃 정의, 크리에이티브 전략까지 한 편의 기획서로 완성하는 경험',
      },
      {
        type: '인턴',
        title: '브랜드·글로벌 마케팅 인턴',
        description:
          '현업 마케터와 함께 캠페인 운영, 인플루언서 시딩, 성과 리포팅을 경험하는 인턴십',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '관심 산업과 브랜드 관찰',
        items: [
          '평소 좋아하는 소비재·플랫폼 브랜드의 캠페인 사례 스크랩하기',
          '교내 홍보단·학보사·동아리 SNS 운영을 통해 콘텐츠 제작 익히기',
          '중국어 기본기와 현지 SNS 플랫폼 트렌드 살펴보기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '콘텐츠 제작 및 데이터 기초 학습',
        items: [
          '개인 또는 팀 단위로 테마형 SNS 채널 운영해 보기',
          'GA4·엑셀·기초 데이터 분석 툴 익히기',
          '기업 서포터즈나 마케팅 학회 활동으로 기획서 작성 경험 쌓기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '직무 인턴 및 포트폴리오 구조화',
        items: [
          '브랜드 마케팅·글로벌 마케팅·퍼포먼스 마케팅 인턴 지원',
          '기획 의도·실행 결과·수치 개선이 드러나는 마케팅 포트폴리오 정리',
          '선배들의 답변과 특강을 통해 B2C·B2B 마케팅 차이 파악하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '포트폴리오 완성 및 실전 지원',
        items: [
          '지원 브랜드의 최근 캠페인과 중화권·글로벌 시장 전략 분석',
          '수치와 인사이트 중심으로 자기소개서 및 포트폴리오 압축',
          '직무 면접에서 브랜드 개선 아이디어를 논리적으로 제안하는 연습하기',
        ],
      },
    ],
  },
  {
    categoryId: 'it-pm',
    name: 'IT·기획/PM',
    englishName: 'PRODUCT & PLANNING',
    color: '#6D28D9',
    backgroundColor: '#F5F3FF',
    icon: Layers,
    tagline: '문제를 발견하고, 새로운 가치를 설계하다.',
    description:
      'IT·기획/PM은 사용자의 문제와 시장의 요구를 분석하고, 새로운 서비스를 기획하거나 기존 제품의 개선 방향을 설계하는 분야입니다.',
    subRoles: [
      {
        id: 'service-planning',
        name: '서비스 기획',
        englishName: 'Service Planning',
        description:
          '사용자 경험 분석 및 서비스 기능·화면 흐름(IA/와이어프레임) 설계',
        keywords: ['서비스기획', 'UX', '화면설계', 'Figma'],
      },
      {
        id: 'product-manager',
        name: '프로덕트 매니저',
        englishName: 'Product Manager',
        description:
          '제품 목표(KPI) 설정, 우선순위 결정 및 개발·디자인 협업 관리',
        keywords: ['PM', 'PO', '프로덕트', '애자일'],
      },
      {
        id: 'business-planning',
        name: '사업기획',
        englishName: 'Business Planning',
        description: '신규 비즈니스 모델 수립, 수익성 검토 및 사업 성과 분석',
        keywords: ['사업기획', '전략', 'BM', '성과분석'],
      },
      {
        id: 'business-development',
        name: '사업개발',
        englishName: 'Business Development',
        description:
          '신규 사업 기회 발굴, 제휴 파트너십 구축 및 시장 확장 추진',
        keywords: ['사업개발', 'BD', '제휴', '파트너십'],
      },
    ],
    majorConnections: [
      {
        title: '중국 로컬 슈퍼앱·플랫폼 UX 벤치마킹',
        description:
          '위챗, 샤오홍슈, 메이투안, 핀둬둬 등 중국 모바일 서비스의 기능과 커머스 구조를 원문으로 분석합니다.',
      },
      {
        title: '인문학적 사용자 공감과 문제 정의 역량',
        description:
          '사용자의 행동 맥락과 언어적 뉘앙스를 깊이 이해해 직관적인 서비스 경험을 설계합니다.',
      },
      {
        title: '글로벌 서비스 현지화(L10n) 및 해외 사업 기획',
        description:
          '국내 IT 플랫폼의 중화권 진출 및 글로벌 파트너십 제휴 업무를 주도합니다.',
      },
    ],
    competencies: [
      {
        id: 'problem-solving',
        name: '문제 발견 및 해결 능력',
        description:
          '현상 이면의 핵심 원인을 정의하고 검증 가능한 해결 가설을 세우는 능력',
        matchKeywords: ['문제', '가설', '해결', '개선', '역기획'],
      },
      {
        id: 'user-understanding',
        name: '서비스 및 사용자 이해',
        description:
          '유저 인터뷰와 행동 흐름 분석을 통해 사용자 중심 UX를 설계하는 역량',
        matchKeywords: ['사용자', '유저', 'UX', '인터뷰', '온보딩'],
      },
      {
        id: 'pm-data',
        name: '데이터 분석 능력',
        description:
          '퍼널·리텐션·A/B 테스트 지표를 해석해 의사결정의 근거로 삼는 능력',
        matchKeywords: ['데이터', 'SQL', '지표', '퍼널', '분석'],
      },
      {
        id: 'doc-planning',
        name: '문서 작성 및 기획 능력',
        description:
          '요구사항 정의서(PRD), 화면 설계서(Figma)를 명확하게 작성하는 역량',
        matchKeywords: ['기획', 'Figma', '와이어프레임', '포트폴리오', '문서'],
      },
      {
        id: 'pm-collab',
        name: '프로젝트 관리 및 협업 능력',
        description:
          '개발자·디자이너·사업팀과 동일한 목표를 공유하며 일정을 조율하는 역량',
        matchKeywords: ['협업', '개발자', '디자이너', '프로젝트', '학회'],
      },
    ],
    certifications: [
      {
        name: 'SQLD (SQL 개발자)',
        description:
          '관계형 데이터베이스 조회 및 데이터 추출 역량을 검증하는 자격',
        usage:
          '개발자 의존도를 줄이고 직접 서비스 로그·사용자 데이터를 추출할 때 유용',
      },
      {
        name: 'ADsP (데이터분석 준전문가)',
        description:
          '데이터 기반 의사결정 및 기초 통계 분석 지식을 다루는 자격',
        usage:
          '비전공자 출신 PM/기획자가 데이터 리터러시를 증명하는 참고 지표로 활용',
      },
      {
        name: '어학 자격증 (HSK / OPIc)',
        description:
          '글로벌 플랫폼 리서치 및 해외 사업개발(BD) 협업을 위한 어학 지표',
        usage:
          '중국·글로벌 IT 기업 사례 조사 및 해외 파트너십 기획 업무에 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '개인 프로젝트',
        title: '서비스 역기획 및 UX 분석 프로젝트',
        description:
          '기존 앱의 불편한 플로우를 분석하고 개선 와이어프레임과 기대 지표를 제안하는 경험',
      },
      {
        type: '학회 및 동아리',
        title: 'IT 창업·프로덕트 연합 동아리',
        description:
          '기획자·디자이너·개발자가 팀을 이뤄 실제 MVP 서비스를 출시·운영해 보는 경험',
      },
      {
        type: '인턴',
        title: 'IT 플랫폼 서비스 기획·PM 인턴',
        description:
          '실무 환경에서 백로그 관리, QA, 사용자 데이터 분석, 기능 개선 배포를 경험',
      },
      {
        type: '이중전공 및 부전공',
        title: '소프트웨어·데이터·경영 관련 연계 전공',
        description:
          '개발 구조와 비즈니스 지표를 함께 이해해 직군 간 소통 비용을 줄이는 기반 마련',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: 'IT 서비스 관찰 및 기초 탐색',
        items: [
          '자주 쓰는 앱의 화면 구조와 기능 변화를 기록하는 습관 들이기',
          '선배들의 커리어 여정을 읽으며 비전공자 PM 진입 경로 파악하기',
          '교내 학회·스터디를 통해 기획 기초 용어 익히기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '역기획 프로젝트 및 툴 학습',
        items: [
          'Figma를 활용한 화면 설계(와이어프레임) 제작 익히기',
          '기존 서비스 1~2개를 선정해 문제 정의 → 개선안 역기획서 작성',
          'SQL·데이터 분석 기초 학습 및 이중전공/부전공 방향 탐색',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '실제 협업 프로젝트 및 인턴십',
        items: [
          'IT 서비스 개발 동아리나 공모전에서 개발자·디자이너와 협업하기',
          'IT 기업 서비스 기획·사업기획·PM 인턴 지원',
          '문제 해결 과정이 돋보이는 10~15페이지 분량의 포트폴리오 정리',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '포트폴리오 고도화 및 채용 지원',
        items: [
          '지원 서비스의 최근 업데이트와 핵심 지표(KPI) 분석하기',
          '포트폴리오의 가설 검증 과정과 실패 회고를 논리적으로 다듬기',
          '현직 선배 조언을 참고해 직무 인터뷰 및 케이스 스터디 대비하기',
        ],
      },
    ],
  },
  {
    categoryId: 'finance-consulting',
    name: '금융·컨설팅',
    englishName: 'FINANCE & CONSULTING',
    color: '#047857',
    backgroundColor: '#ECFDF5',
    icon: ChartNoAxesCombined,
    tagline: '데이터와 논리로 산업과 기업의 전략적 의사결정을 이끌다.',
    description:
      '금융·컨설팅은 기업 경영 전략 수립, 시장 진입 타당성 분석, 재무·투자 리서치를 통해 조직의 핵심 의사결정을 지원하는 분야입니다.',
    subRoles: [
      {
        id: 'strategy-consulting',
        name: '전략 컨설팅',
        englishName: 'Strategy Consulting',
        description:
          '기업 신사업·해외진출 전략 수립, 조직 및 프로세스 혁신 자문',
        keywords: ['컨설팅', '전략', 'MECE', '리서치'],
      },
      {
        id: 'industry-research',
        name: '산업·기업 리서치',
        englishName: 'Industry & Equity Research',
        description:
          '국내외 산업 밸류체인 및 상장 기업 재무·실적 분석 리포트 작성',
        keywords: ['리서치', 'RA', '애널리스트', '산업분석'],
      },
      {
        id: 'corporate-finance',
        name: '기업금융·IB',
        englishName: 'Corporate Finance / IB',
        description: 'M&A 자문, 자금 조달, 기업가치 평가(Valuation) 및 딜 실행',
        keywords: ['IB', 'M&A', '금융', '기업금융'],
      },
      {
        id: 'commercial-banking',
        name: '은행·자산운용·여신',
        englishName: 'Banking & Asset Management',
        description: '기업 여신 심사, 외환·무역금융 지원 및 글로벌 자산 배분',
        keywords: ['은행', '외환', '자산운용', '여신'],
      },
    ],
    majorConnections: [
      {
        title: '중국 원문 공시 및 현지 산업 리포트 직접 독해',
        description:
          '중화권 상장 기업 공시, 현지 증권사 리포트, 정책 문건을 원문으로 신속히 분석합니다.',
      },
      {
        title: '동아시아 공급망 및 매크로 정책 해석',
        description:
          '반도체·배터리·소비재 등 한중 산업 밸류체인 변화가 기업 실적에 미치는 영향을 진단합니다.',
      },
      {
        title: '크로스보더 딜 및 해외 진출 자문',
        description:
          '국내 기업의 중화권 진출 및 현지 기업 대상 실사(Due Diligence) 리서치를 수행합니다.',
      },
    ],
    competencies: [
      {
        id: 'structured-thinking',
        name: '논리적 문제 구조화',
        description:
          '복잡한 경영 이슈를 MECE 원칙으로 분해하고 핵심 가설을 도출하는 역량',
        matchKeywords: ['구조화', 'MECE', '논리', '전략', '컨설팅'],
      },
      {
        id: 'financial-literacy',
        name: '재무·회계 분석 역량',
        description:
          '재무제표(손익계산서·재무상태표·현금흐름표)를 읽고 기업 가치를 해석하는 능력',
        matchKeywords: ['재무', '회계', '재무제표', '밸류에이션', '금융'],
      },
      {
        id: 'desk-research',
        name: '산업 리서치 및 정보 종합',
        description:
          '국내외 1차·2차 자료를 빠르게 수집·교차 검증해 인사이트를 도출하는 역량',
        matchKeywords: ['리서치', 'RA', '공시', '산업', '보고서'],
      },
      {
        id: 'quant-modeling',
        name: '정량 데이터 및 엑셀 모델링',
        description:
          '시장 규모 추정(Market Sizing) 및 재무 시뮬레이션 모델 구축 능력',
        matchKeywords: ['엑셀', '정량', '모델링', '데이터', '수치'],
      },
    ],
    certifications: [
      {
        name: '재경관리사',
        description:
          '재무회계·세무회계·원가관리회계 실무 지식을 검증하는 국가공인 자격',
        usage:
          '인문계 전공자가 재무제표와 회계 원리를 체계적으로 학습하는 입문용으로 활용',
      },
      {
        name: '투자자산운용사',
        description:
          '금융상품, 투자전략, 리스크 관리 및 거시경제 이해를 다루는 자격',
        usage:
          '증권·자산운용·은행권 지원 시 금융 기초 지식을 보여주는 참고 지표로 활용',
      },
      {
        name: 'CFA (Level 1 등)',
        description: '글로벌 투자분석·재무관리 전문성을 다루는 국제 자격',
        usage:
          '리서치·IB·자산운용 커리어를 목표로 하는 경우 장기적인 역량 학습에 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '인턴',
        title: '컨설팅 펌 RA(Research Assistant) 인턴',
        description:
          '실제 컨설팅 프로젝트에 투입되어 산업 리서치, 전문가 인터뷰, 장표 작성을 경험',
      },
      {
        type: '학회 및 동아리',
        title: '교내 경영전략·금융 리서치 학회',
        description:
          '매주 케이스 스터디와 기업 가치 분석 발표를 통해 논리적 사고를 훈련하는 활동',
      },
      {
        type: '이중전공 및 부전공',
        title: '경제학·경영학·국제금융 연계 전공',
        description:
          '거시경제 흐름과 기업 재무 의사결정의 이론적 토대를 다지는 과정',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '경제·산업 기초 감각 익히기',
        items: [
          '경제 신문 및 한중 산업 동향 기사를 꾸준히 읽으며 배경지식 쌓기',
          '회계원리·경제학원론 등 기초 상경 과목 수강하기',
          '중국어 실력 유지를 위한 원문 읽기 습관 들이기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '학회 활동 및 재무 기초 학습',
        items: [
          '경영전략·금융·리서치 학회에 참여해 케이스 분석 경험 쌓기',
          '재경관리사·투자자산운용사 등 기초 금융·회계 지식 학습',
          '영어 비즈니스 커뮤니케이션 및 엑셀 데이터 정리 역량 키우기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: 'RA 인턴십 및 산업 전문성 확보',
        items: [
          '컨설팅 펌 RA 인턴 또는 증권사 리서치 보조 인턴 지원',
          '중국 원문 리포트·공시를 활용한 나만의 산업 분석 리포트 작성',
          '금융·컨설팅 현직 선배에게 커리어 패스와 준비 우선순위 질문하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '케이스 인터뷰 및 지원 준비',
        items: [
          '컨설팅 케이스 인터뷰(Market Sizing, 수익성 개선 등) 실전 연습',
          '금융권 필기(경제·경영·시사) 및 직무 PT 면접 대비',
          '인턴·학회 프로젝트에서 도출한 정량적 성과 중심으로 서류 정리',
        ],
      },
    ],
  },
  {
    categoryId: 'public-sector',
    name: '공기업·공무원',
    englishName: 'PUBLIC SECTOR',
    color: '#334155',
    backgroundColor: '#F1F5F9',
    icon: Landmark,
    tagline: '공공의 이익과 국가 간 교류를 잇는 공적 커리어를 만들다.',
    description:
      '공기업·공무원은 무역진흥, 공공외교, 통상 정책, 공공 인프라 운영 등 사회적 가치와 공익을 실현하는 분야입니다.',
    subRoles: [
      {
        id: 'trade-public-corp',
        name: '무역·통상 공공기관',
        englishName: 'Trade & Public Agency',
        description:
          '중소·중견기업 해외 진출 지원, 해외 무역관 운영 및 통상 조사',
        keywords: ['공기업', '무역진흥', '무역관', '공공기관'],
      },
      {
        id: 'public-diplomacy-org',
        name: '국제교류·문화 공공기관',
        englishName: 'International Exchange Agency',
        description:
          '한중 및 국제 문화·학술 교류 사업 기획 및 공적개발원조(ODA) 운영',
        keywords: ['국제교류', 'ODA', '공공외교', '재단'],
      },
      {
        id: 'civil-servant',
        name: '국가직·지방직 공무원',
        englishName: 'Civil Servant',
        description:
          '출입국관리, 관세, 외무영사, 일반행정 등 공공 행정 실무 수행',
        keywords: ['공무원', '출입국', '관세', '행정'],
      },
    ],
    majorConnections: [
      {
        title: '어학특기자 및 중국어 전문 전형 활용',
        description:
          '무역진흥·국제교류 공공기관 및 출입국·관세 직렬에서 중국어 특기 역량을 직접 발휘합니다.',
      },
      {
        title: '한중 정책·통상 환경 이해',
        description:
          '중국 관련 공공 프로젝트, 현지 사무소(무역관·문화원) 파견 및 대외 협력 실무를 수행합니다.',
      },
    ],
    competencies: [
      {
        id: 'ncs-aptitude',
        name: 'NCS 직업기초능력',
        description:
          '의사소통·수리·문제해결·자원관리 등 공공기관 표준 직무 수행 역량',
        matchKeywords: ['NCS', '필기', '공기업', '공공기관'],
      },
      {
        id: 'public-lang',
        name: '공인 어학 및 중국어 전문성',
        description:
          '서류 가산점 및 어학특기 전형 충족을 위한 고득점 어학 역량',
        matchKeywords: ['HSK', '어학', '특기자', '영어'],
      },
      {
        id: 'policy-literacy',
        name: '행정·통상·시사 이해도',
        description:
          '공공 사업의 절차적 공정성과 최신 통상·정책 이슈를 파악하는 능력',
        matchKeywords: ['정책', '통상', '행정', '공공'],
      },
    ],
    certifications: [
      {
        name: 'HSK 6급 (고득점)',
        description:
          '공공기관 어학특기 전형 및 서류 정량 가산점 확보를 위한 핵심 지표',
        usage:
          '무역진흥·국제교류 공공기관 및 어학 전형 지원 시 서류 통과에 활용',
      },
      {
        name: '컴퓨터활용능력 1급 / 한국사능력검정 1급',
        description:
          '다수 공기업·공공기관 채용에서 정량 가산점으로 반영되는 자격',
        usage: '서류 전형 가산점 확보를 위한 기본 준비 항목으로 활용',
      },
      {
        name: '국제무역사 1급',
        description:
          '무역·통상 공기업 전공 필기 및 면접 대비를 위한 실무 지식 자격',
        usage: '무역진흥 기관 지원 시 수출입 지원 사업 이해도를 높이는 데 유용',
      },
    ],
    recommendedActivities: [
      {
        type: '인턴',
        title: '공공기관 체험형 인턴 및 해외 무역관 인턴',
        description:
          '공공 행정 프로세스를 경험하고 블라인드 면접에서 실제 사업 이해도를 어필하는 경험',
      },
      {
        type: '대외활동',
        title: 'GTEP 및 공공외교·국제교류 서포터즈',
        description:
          '중소기업 수출 지원이나 한중 청년 교류 프로그램을 직접 운영해 보는 활동',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '공공 분야 직렬 및 기관 탐색',
        items: [
          '무역진흥·국제교류 공기업과 국가직 직렬(외무영사·출입국·관세 등) 차이 알아보기',
          '중국어 전공 수업과 어학 기초 성실히 다지기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '가산점 자격증 및 어학 완성',
        items: [
          'HSK 6급 고득점, TOEIC, 한국사 1급, 컴활 1급 등 정량 요건 확보',
          '국제교류 재단·지자체 대외활동 또는 GTEP 참여 검토',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '체험형 인턴 및 필기 기초',
        items: [
          '관심 공공기관 체험형 인턴 또는 해외 무역관 인턴 경험 쌓기',
          'NCS 직업기초능력 및 전공 필기(무역학·경제학·행정학 등) 학습 시작',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '필기 집중 및 블라인드 면접 대비',
        items: [
          '목표 기관의 최근 주요 사업과 국정과제 연계성 분석',
          '블라인드 채용 기준에 맞춘 경험 기술서 및 상황·토론 면접 준비',
        ],
      },
    ],
  },
  {
    categoryId: 'language-diplomacy',
    name: '통번역·외교',
    englishName: 'LANGUAGE & DIPLOMACY',
    color: '#B45309',
    backgroundColor: '#FFFBEB',
    icon: Languages,
    tagline: '정교한 언어 감각으로 문화와 국가 간의 신뢰를 잇다.',
    description:
      '통번역·외교는 전문 통번역, 국제회의·미디어 로컬라이징, 외교·영사 업무를 통해 언어와 문화의 경계를 연결하는 분야입니다.',
    subRoles: [
      {
        id: 'inhouse-interpreter',
        name: '기업 인하우스 통번역사',
        englishName: 'In-house Interpreter & Translator',
        description: '임원진·기술진 순차·동시통역 및 계약서·기술문서 전문 번역',
        keywords: ['통번역', '통역', '번역', '인하우스'],
      },
      {
        id: 'media-localization',
        name: '미디어·콘텐츠 로컬라이징',
        englishName: 'Media & Content Localization',
        description:
          'OTT 영상, 웹툰, 게임 콘텐츠의 중화권 자막·더빙 현지화 총괄',
        keywords: ['로컬라이징', '영상번역', '게임', '웹툰'],
      },
      {
        id: 'diplomacy-consular',
        name: '외교·재외공관 전문직',
        englishName: 'Diplomacy & Consular Affairs',
        description: '외교부·재외공관 행정 및 정무·경제·영사 협력 실무 수행',
        keywords: ['외교', '대사관', '영사', '국제기구'],
      },
    ],
    majorConnections: [
      {
        title: '중국학대학 심화 어학 및 지역학 역량',
        description:
          '고급 한중·중한 통번역 훈련과 중국 정치·사회·문화에 대한 깊이 있는 배경지식을 직접 활용합니다.',
      },
      {
        title: '뉘앙스와 문화적 맥락을 살리는 고품질 현지화',
        description:
          '기계번역이 대체하기 어려운 협상 현장 통역과 콘텐츠 톤앤매너 조율을 담당합니다.',
      },
    ],
    competencies: [
      {
        id: 'bilingual-mastery',
        name: '고급 한중·중한 전환 능력',
        description:
          '전문 분야 용어를 정확하고 자연스러운 목표 언어로 구사하는 역량',
        matchKeywords: ['통역', '번역', '통번역', '중국어', '한중'],
      },
      {
        id: 'domain-knowledge',
        name: '산업·외교 전문 배경지식',
        description:
          'IT·반도체·게임·정치외교 등 통번역 대상 분야의 구조와 용어 이해',
        matchKeywords: ['외교', '게임', '콘텐츠', '기술', '용어'],
      },
      {
        id: 'intercultural-sense',
        name: '이문화 조율 및 의전 감각',
        description:
          '공식 회의·협상 현장에서 문화적 오해를 줄이고 품격 있는 소통을 지원하는 역량',
        matchKeywords: ['의전', '협상', '문화', '국제회의'],
      },
    ],
    certifications: [
      {
        name: 'ITT 비즈니스 통번역 자격증',
        description: '실무 비즈니스 통역 및 번역 정확도를 평가하는 민간 자격',
        usage:
          '기업 인하우스 통번역 및 로컬라이징 직무 지원 시 기초 역량 참고 지표로 활용',
      },
      {
        name: 'HSK 6급 및 HSKK 고급',
        description: '고급 구어 표현 및 청해·독해 완성을 보여주는 어학 지표',
        usage:
          '통번역대학원 진학 준비 및 어학 특화 직무 지원 시 기본 요건으로 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '대외활동',
        title: '국제행사·포럼 의전 및 통역 서포터즈',
        description:
          '실제 한중 포럼, 영화제, 비즈니스 상담회 현장에서 순차통역과 의전을 경험',
      },
      {
        type: '교환학생',
        title: '중국 유수 대학 교환학생 및 현지 어학 심화',
        description:
          '원어민 수준의 표현력과 현지 시사·문화 감각을 끌어올리는 경험',
      },
      {
        type: '개인 프로젝트',
        title: '전문 분야 용어집(Glossary) 및 번역 포트폴리오 구축',
        description:
          '게임·웹툰·IT·경제 등 관심 분야의 한중 병렬 번역 샘플을 정리하는 활동',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '발음·청해·독해 기본기 완성',
        items: [
          '원어민 음성 쉐도잉과 정독 훈련으로 탄탄한 중국어 기본기 구축',
          '한중 시사·문화 관련 기사 비교 읽기 시작하기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '통번역 스터디 및 현장 경험',
        items: [
          '교내 통번역 학회나 스터디에서 노트테이킹과 순차통역 기초 훈련',
          '국제행사·박람회 통역 봉사 및 교환학생 준비하기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '진로 방향 설정 (취업 vs 통번역대학원)',
        items: [
          '인하우스 통번역·로컬라이징 직무 인턴 지원 또는 통번역대학원 입시 준비',
          '관심 산업군(게임·콘텐츠·제조·외교) 전문 용어집 축적하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '실전 통번역 테스트 및 포트폴리오 완성',
        items: [
          '기업 채용 과정의 필기 번역·통역 테스트 실전 연습',
          '재외공관·국제기구·글로벌 콘텐츠 기업 채용 공고 모니터링 및 지원',
        ],
      },
    ],
  },
  {
    categoryId: 'tech-data',
    name: 'AI·데이터',
    englishName: 'TECH & DATA',
    color: '#0E7490',
    backgroundColor: '#ECFEFE',
    icon: Cpu,
    tagline: '언어 데이터와 기술로 AI 시대의 새로운 지능을 설계하다.',
    description:
      'AI·데이터는 데이터 분석, AI 언어 모델(LLM) 학습·평가, 다국어 자연어처리(NLP) 및 데이터 기반 비즈니스 인사이트를 도출하는 분야입니다.',
    subRoles: [
      {
        id: 'data-analyst',
        name: '데이터 분석가',
        englishName: 'Data Analyst',
        description:
          'SQL·Python 기반 서비스 로그 분석, 대시보드 구축 및 지표 인사이트 도출',
        keywords: ['데이터분석', 'SQL', 'Python', 'BI'],
      },
      {
        id: 'ai-linguist',
        name: 'AI 언어 데이터·프롬프트 설계',
        englishName: 'AI Linguist & LLM Evaluation',
        description:
          '다국어 LLM 학습 데이터 설계, AI 응답 품질 평가(RLHF) 및 고도화',
        keywords: ['AI', 'LLM', '언어데이터', '프롬프트', 'NLP'],
      },
      {
        id: 'it-developer',
        name: '소프트웨어·AI 엔지니어',
        englishName: 'Software & AI Engineer',
        description:
          '웹·앱 백엔드/프론트엔드 개발 및 AI 서비스 파이프라인 구축',
        keywords: ['개발', '엔지니어', 'AI개발', '소프트웨어'],
      },
    ],
    majorConnections: [
      {
        title: '다국어 AI(LLM) 평가 및 언어 데이터 설계',
        description:
          '한국어와 중국어의 문맥·뉘앙스·문화적 정확도를 검증하는 AI 언어 전문가로 활약합니다.',
      },
      {
        title: '언어학·지역학 도메인 지식과 데이터 분석의 결합',
        description:
          '비정형 텍스트 데이터(리뷰, SNS, 뉴스) 분석에서 언어적 구조 이해를 강점으로 활용합니다.',
      },
    ],
    competencies: [
      {
        id: 'sql-python',
        name: 'SQL 및 Python 데이터 처리',
        description:
          '대규모 데이터를 추출·전처리하고 통계적으로 분석하는 프로그래밍 역량',
        matchKeywords: ['SQL', 'Python', '데이터', '분석', '전처리'],
      },
      {
        id: 'llm-eval',
        name: '언어 데이터 설계 및 AI 품질 평가',
        description:
          '생성형 AI의 다국어 응답 정확성·안전성을 평가하고 기준을 수립하는 역량',
        matchKeywords: ['AI', 'LLM', '언어', '평가', 'NLP'],
      },
      {
        id: 'business-insight',
        name: '지표 정의 및 시각화 커뮤니케이션',
        description:
          '분석 결과를 현업 팀이 이해할 수 있는 대시보드와 액션 아이템으로 전달하는 능력',
        matchKeywords: ['지표', '시각화', '태블로', '인사이트'],
      },
    ],
    certifications: [
      {
        name: 'SQLD (SQL 개발자)',
        description:
          '데이터베이스 모델링 및 SQL 쿼리 작성 능력을 검증하는 국가공인 자격',
        usage:
          '데이터 분석가·AI 데이터 직무 지원 시 기본 데이터 추출 역량 증빙에 활용',
      },
      {
        name: 'ADsP (데이터분석 준전문가)',
        description: '데이터 분석 기획, 데이터 처리 및 통계 분석 기초 자격',
        usage:
          '인문계 전공자가 데이터 분석 체계를 학습하고 입문 역량을 보여주는 데 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '이중전공 및 부전공',
        title: 'AI융합·데이터사이언스·소프트웨어 이중전공',
        description:
          '전산·통계·프로그래밍 기초를 체계적으로 수강해 기술 역량을 확보하는 과정',
      },
      {
        type: '개인 프로젝트',
        title: '텍스트·시장 데이터 분석 프로젝트',
        description:
          '중국·국내 플랫폼 리뷰 데이터를 크롤링·분석해 시각화 리포트로 구현하는 경험',
      },
      {
        type: '인턴',
        title: 'AI 데이터·데이터 분석 인턴십',
        description:
          'IT·AI 기업에서 다국어 데이터 구축이나 서비스 지표 분석 실무를 경험',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '코딩·통계 기초 입문',
        items: [
          'Python 기초 문법과 기초 통계 과목 수강하며 적성 탐색하기',
          'AI·데이터 분야 선배들의 이중전공·부트캠프 경로 살펴보기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '이중전공 진입 및 자격증 취득',
        items: [
          '데이터·소프트웨어 관련 이중전공 또는 부전공 진입',
          'SQLD, ADsP 취득 및 공공 데이터 분석 공모전 참여하기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '실전 분석 프로젝트 및 인턴십',
        items: [
          'GitHub·노션에 데이터 분석 과정과 코드가 담긴 프로젝트 아카이빙',
          'AI 언어 데이터·데이터 분석 직무 인턴십 지원하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '코딩·SQL 테스트 및 직무 지원',
        items: [
          '기업 데이터 직군 SQL 테스트 및 분석 과제 전형 집중 대비',
          '다국어 AI 서비스·글로벌 플랫폼 기업의 데이터 직무 지원',
        ],
      },
    ],
  },
  {
    categoryId: 'academia',
    name: '대학원·유학',
    englishName: 'ACADEMIA',
    color: '#C2410C',
    backgroundColor: '#FFF7ED',
    icon: GraduationCap,
    tagline: '깊이 있는 연구와 학문적 전문성으로 커리어의 지평을 넓히다.',
    description:
      '대학원·유학은 국내외 대학원 진학을 통해 지역학, 국제관계, 경영·경제, 통번역, 데이터 등 특정 분야의 학술적·전문적 깊이를 쌓는 진로입니다.',
    subRoles: [
      {
        id: 'china-grad-school',
        name: '중국·중화권 대학원 유학',
        englishName: 'Graduate Study in Greater China',
        description:
          '칭화대·베이징대·푸단대 등 중화권 주요 대학원 석·박사 과정 진학',
        keywords: ['유학', '중국대학원', '석사', '장학금'],
      },
      {
        id: 'gsti-interpretation',
        name: '통번역대학원 진학',
        englishName: 'Graduate School of Interpretation & Translation',
        description: '한중 국제회의 통역사·전문 번역사 양성을 위한 석사 과정',
        keywords: ['통번역대학원', '통대', '국제회의통역'],
      },
      {
        id: 'domestic-overseas-grad',
        name: '국내외 일반·전문대학원',
        englishName: 'Domestic & Global Graduate School',
        description:
          '국제학·경영(MBA)·정책·데이터 분야 석박사 연구 및 연구기관 진출',
        keywords: ['대학원', '석사', '연구', '국제대학원'],
      },
    ],
    majorConnections: [
      {
        title: '중국 지역학 및 원전 연구 기반',
        description:
          '학부 전공 수업에서 축적한 문헌 독해력과 지역 이해를 바탕으로 심화 연구 주제를 발전시킵니다.',
      },
      {
        title: '정부초청 및 공자아카데미 등 유학 장학 프로그램 연계',
        description:
          '중국 정부 장학금(CSC) 등 다양한 학술 교류 트랙을 활용해 해외 석사 학위를 취득합니다.',
      },
    ],
    competencies: [
      {
        id: 'academic-research',
        name: '학술 문헌 조사 및 연구 설계',
        description:
          '연구 문제를 설정하고 선행 연구를 분석해 논리적인 논문을 작성하는 역량',
        matchKeywords: ['연구', '논문', '학술', '석사', '대학원'],
      },
      {
        id: 'academic-lang',
        name: '학술 중국어·영어 독해 및 작문',
        description:
          '원어 강의 수강, 세미나 발표 및 학술 논문 작성을 수행하는 고급 어학 역량',
        matchKeywords: ['HSK', '유학', '통번역대학원', '어학'],
      },
    ],
    certifications: [
      {
        name: 'HSK 6급 (고득점) / TOEFL·IELTS',
        description: '중국 및 해외 대학원 입학 사정의 기본 어학 요건',
        usage:
          '중화권 및 영미권 대학원 지원 서류 및 장학금 신청 시 필수 제출 지표로 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '교내 활동',
        title: '학부 연구생 및 전공 교수님 연구실 세미나',
        description:
          '관심 연구 분야의 학술 세미나에 참여해 연구 방법론과 논문 작성을 미리 경험',
      },
      {
        type: '교환학생',
        title: '중국 주요 대학 교환학생 파견',
        description:
          '유학 희망 대학의 학풍과 수업을 사전에 경험하고 현지 교수진과 교류하는 기회',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '전공 학점 관리 및 학문적 관심 탐색',
        items: [
          '전공 기초 과목 성실히 수강하며 탄탄한 학점 기반 마련',
          '중국 문학·어학·정치·경제 중 깊이 파고들고 싶은 세부 영역 탐색',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '교환학생 및 학술 활동 참여',
        items: [
          '중국 교환학생 파견을 통해 현지 대학 수업 및 연구 환경 경험',
          '전공 학술 소모임이나 논문 공모전 참여해 보기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '진학 트랙 구체화 및 입시 준비',
        items: [
          '중국 유학·통번역대학원·국내외 대학원 중 목표 트랙 결정',
          'HSK 6급 고득점 및 영어 공인 성적 확보, 지도교수님 상담 진행',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '연구계획서 작성 및 원서 지원',
        items: [
          '연구계획서(SOP) 및 추천서 준비, 장학금(CSC 등) 일정 확인',
          '통번역대학원 지원 시 실전 구술·번역 시험 집중 대비',
        ],
      },
    ],
  },
  {
    categoryId: 'others',
    name: '기타',
    englishName: 'OTHERS',
    color: '#52525B',
    backgroundColor: '#F4F4F5',
    icon: LayoutGrid,
    tagline: '전공의 경계를 넘어 나만의 독창적인 커리어를 개척하다.',
    description:
      'HR(인사), SCM·물류, 법률·노무, 미디어·엔터테인먼트, 창업 등 다양한 영역에서 중국학 전공자의 강점을 발휘하는 분야입니다.',
    subRoles: [
      {
        id: 'hr-talent',
        name: 'HR·글로벌 채용',
        englishName: 'Human Resources',
        description: '인재 채용, 해외 법인 주재원 관리 및 조직문화 기획',
        keywords: ['HR', '인사', '채용', '조직문화'],
      },
      {
        id: 'scm-logistics',
        name: 'SCM·물류 관리',
        englishName: 'Supply Chain & Logistics',
        description: '글로벌 공급망 최적화, 수출입 물류 운영 및 재고 관리',
        keywords: ['SCM', '물류', '공급망', '운영'],
      },
      {
        id: 'media-ent',
        name: '미디어·엔터테인먼트·창업',
        englishName: 'Media, Entertainment & Startup',
        description: '글로벌 아티스트·IP 비즈니스, 콘텐츠 제작 및 초기 창업',
        keywords: ['엔터', '미디어', '창업', 'PD'],
      },
    ],
    majorConnections: [
      {
        title: '다문화 감수성과 유연한 소통 역량',
        description:
          '다양한 배경의 구성원 및 해외 파트너를 조율하는 HR·운영·미디어 직무에서 강점을 발휘합니다.',
      },
    ],
    competencies: [
      {
        id: 'adaptability',
        name: '실무 적응력 및 소통 역량',
        description:
          '새로운 산업 환경과 직무 프로세스를 빠르게 습득하고 협업하는 능력',
        matchKeywords: ['소통', '협업', '운영', '관리', '글로벌'],
      },
      {
        id: 'domain-initiative',
        name: '자기주도적 전문성 구축',
        description:
          '관심 분야의 인턴십·프로젝트를 통해 고유한 직무 스토리를 만들어 가는 역량',
        matchKeywords: ['인턴', '프로젝트', '창업', '경험'],
      },
    ],
    certifications: [
      {
        name: 'HSK 6급 / 공인 영어 성적',
        description:
          '글로벌 기업 및 해외 연계 부서 지원 시 기본 소통 역량을 보여주는 지표',
        usage:
          '해외 법인 관리, 글로벌 IP 비즈니스, 물류 운영 등 다양한 직무에 활용',
      },
    ],
    recommendedActivities: [
      {
        type: '인턴',
        title: '관심 산업군 직무 체험 인턴',
        description:
          'HR·운영·엔터테인먼트·스타트업 등 희망 분야의 실제 업무 흐름을 경험',
      },
      {
        type: '창업 경험',
        title: '교내 창업 지원단 및 사이드 프로젝트',
        description:
          '작은 비즈니스 아이디어를 직접 기획·실행하며 문제 해결력을 기르는 활동',
      },
    ],
    gradeGuides: [
      {
        grade: '1학년',
        stageTitle: '폭넓은 경험과 흥미 발견',
        items: [
          '교내외 다양한 활동에 참여하며 내가 몰입하는 일의 유형 파악하기',
          '중국어 기본기와 커뮤니케이션 역량 쌓기',
        ],
      },
      {
        grade: '2학년',
        stageTitle: '관심 직무 탐색 및 역량 보완',
        items: [
          'HR·물류·미디어·법률 등 관심 직무의 현직 선배 프로필 살펴보기',
          '필요한 실무 툴이나 관련 부전공·수업 탐색하기',
        ],
      },
      {
        grade: '3학년',
        stageTitle: '직무 관련 인턴 및 프로젝트 수행',
        items: [
          '희망 분야 인턴십 또는 실무형 대외활동 참여하기',
          '전공 역량과 직무 경험을 연결하는 나만의 스토리 정리하기',
        ],
      },
      {
        grade: '4학년',
        stageTitle: '지원 기업 분석 및 채용 도전',
        items: [
          '직무 적합성이 드러나는 경험 중심으로 자기소개서 작성',
          '선배들의 답변 기록을 참고해 실전 면접 준비하기',
        ],
      },
    ],
  },
];

export const CAREER_CATEGORY_MAP: Record<string, CareerCategoryConfig> =
  Object.fromEntries(CAREER_CATEGORIES.map((c) => [c.categoryId, c]));

// 기존 프로필·질문답변·아카이브의 한글 직무명을 표준 categoryId로 매핑
export function resolveCategoryIdFromJobName(jobName?: string): string {
  if (!jobName) return 'others';
  const normalized = jobName.trim();
  const exact = CAREER_CATEGORIES.find((c) => c.name === normalized);
  if (exact) return exact.categoryId;

  if (normalized.includes('해외영업') || normalized.includes('무역'))
    return 'global-business';
  if (normalized.includes('마케팅') || normalized.includes('브랜딩'))
    return 'marketing-branding';
  if (
    normalized.includes('IT') ||
    normalized.includes('기획') ||
    normalized.includes('PM')
  ) {
    return 'it-pm';
  }
  if (normalized.includes('금융') || normalized.includes('컨설팅'))
    return 'finance-consulting';
  if (normalized.includes('공기업') || normalized.includes('공무원'))
    return 'public-sector';
  if (normalized.includes('통번역') || normalized.includes('외교'))
    return 'language-diplomacy';
  if (normalized.includes('AI') || normalized.includes('데이터'))
    return 'tech-data';
  if (normalized.includes('대학원') || normalized.includes('유학'))
    return 'academia';
  return 'others';
}
