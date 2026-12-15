export type PanelSearchScope =
  | '전체 기록'
  | '현재 페이지'
  | '선배 답변'
  | '학과 멘토링'
  | '동문·직무 특강'
  | '선배 프로필'
  | '내 서재';

export type RagSourceType =
  | '현재 페이지'
  | '내 서재'
  | '선배 답변'
  | '학과 멘토링'
  | '동문·직무 특강'
  | '선배 커리어 프로필'
  | 'Career Journey';

export interface RagDocument {
  id: string;
  sourceType: RagSourceType;
  title: string;
  authorId?: string;
  authorLabel: string;
  jobCategory: string;
  dateLabel: string;
  excerpt: string;
  fullText: string;
  tags: string[];
  targetTab: 'answers' | 'archive' | 'mentors' | 'profile' | 'current';
  isPublic: boolean;
  isDeleted?: boolean;
}

export interface VerifiedSourceItem extends RagDocument {
  citeNumber: number;
}

export interface AskTurnMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  scope?: PanelSearchScope;
  createdAt: string;
  sufficient?: boolean;
  verifiedSources?: VerifiedSourceItem[];
  followUpQuestions?: string[];
  recommendedMentorIds?: string[];
  feedback?: 'up' | 'down' | null;
  savedToLibrary?: boolean;
  errorMessage?: string;
}

export interface AskConversationSession {
  id: string;
  ownerUserId: string;
  title: string;
  updatedAt: string;
  messages: AskTurnMessage[];
}

export interface SavedAskLibraryItem {
  id: string;
  ownerUserId: string;
  question: string;
  answerMarkdown: string;
  sources: VerifiedSourceItem[];
  savedAt: string;
}

export interface CurrentPageContextInfo {
  pageKey:
    | 'home'
    | 'answers'
    | 'waiting'
    | 'mentors'
    | 'archive'
    | 'library'
    | 'profile'
    | 'other';
  pageLabel: string;
  summaryText: string;
  pageActions: string[];
}
