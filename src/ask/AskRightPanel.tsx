import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  ChevronDown,
  ArrowUp,
  Square,
  Plus,
  History,
  Maximize2,
  Minimize2,
  X,
  Copy,
  Check,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  ArrowUpRight,
  MessageSquarePlus,
  UserCheck,
  AlertCircle,
  Pencil,
  Trash2,
} from 'lucide-react';
import AskBookMascot from './AskBookMascot';
import type { ExtendedCareerProfile } from '../profile/profileTypes';
import { getAllExtendedProfiles } from '../profile/profileStorage';
import {
  detectCurrentPageContext,
  retrieveScopedDocuments,
  recommendMentorsForQuery,
  synthesizeLocalGroundedAnswer,
  getUserAskSessions,
  saveUserAskSession,
  deleteUserAskSession,
  saveToAskLibrary,
} from './askRetrieval';
import type {
  AskConversationSession,
  AskTurnMessage,
  PanelSearchScope,
  VerifiedSourceItem,
} from './askTypes';

interface AskRightPanelProps {
  currentUserId: string;
  currentUserRole: '재학생' | '졸업생';
  viewerProfile: ExtendedCareerProfile | null;
  isProfileViewOpen: boolean;
  activeProfileName?: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  panelWidth: number;
  onPanelWidthChange: (width: number) => void;
  onNavigateSourceKeepingPanel: (source: VerifiedSourceItem) => void;
  onOpenMentorProfileKeepingPanel: (mentorId: string) => void;
  onAskMentorDirectly: (
    mentor: ExtendedCareerProfile,
    prefillQuestion: string
  ) => void;
  onOpenDirectQuestion: (prefillQuestion?: string) => void;
  onOpenMentorDirectoryKeepingPanel: () => void;
}

const SCOPE_OPTIONS: PanelSearchScope[] = [
  '전체 기록',
  '현재 페이지',
  '선배 답변',
  '학과 멘토링',
  '동문·직무 특강',
  '선배 프로필',
  '내 서재',
];

const RECOMMENDED_QUESTIONS: string[] = [
  '중국학 전공자가 진출할 수 있는 직무는?',
  '교환학생과 인턴 중 어떤 경험이 더 중요할까요?',
  '비전공자도 IT 기획 직무에 취업할 수 있나요?',
  '중국어 외에 어떤 역량을 준비하면 좋을까요?',
];

const LOADING_STEPS = [
  '관련 선배 답변을 검색하고 있어요.',
  '멘토링과 특강 기록을 확인하고 있어요.',
  '선배들의 조언을 정리하고 있어요.',
];

function renderMarkdownWithCitations(
  markdown: string,
  sources: VerifiedSourceItem[],
  onClickSource: (src: VerifiedSourceItem) => void
) {
  const sourceMap = new Map<number, VerifiedSourceItem>();
  sources.forEach((s) => sourceMap.set(s.citeNumber, s));

  const renderInline = (text: string, keyPrefix: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|\[\d+\])/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong
            key={`${keyPrefix}-b-${idx}`}
            className="font-semibold text-[#18181B]"
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      const citeMatch = part.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const num = Number(citeMatch[1]);
        const src = sourceMap.get(num);
        if (!src) return null;
        return (
          <button
            key={`${keyPrefix}-c-${idx}`}
            type="button"
            onClick={() => onClickSource(src)}
            title={`${src.title} (${src.authorLabel})`}
            className="inline-flex items-center justify-center align-baseline mx-0.5 px-1.5 rounded-[4px] bg-[#EEF2FF] hover:bg-[#DBEAFE] text-[#254EDB] text-[11.5px] font-semibold transition-colors"
          >
            [{num}]
          </button>
        );
      }
      return (
        <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>
      );
    });
  };

  return markdown.split('\n').map((rawLine, i) => {
    const line = rawLine.trim();
    if (!line) return <div key={`sp-${i}`} className="h-2" />;

    if (line.startsWith('### ') || line.startsWith('## ')) {
      return (
        <h4
          key={`h-${i}`}
          className="text-[15px] font-bold text-[#18181B] mt-4 mb-1.5"
        >
          {renderInline(line.replace(/^#{2,3}\s+/, ''), `h-${i}`)}
        </h4>
      );
    }

    const numMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      return (
        <div key={`ol-${i}`} className="flex items-start gap-2 my-1.5">
          <span className="shrink-0 w-4 h-4 rounded-full bg-[#F4F4F5] text-[#18181B] text-[11px] font-semibold flex items-center justify-center mt-1">
            {numMatch[1]}
          </span>
          <div className="flex-1 text-[14.5px] leading-[1.72] text-[#3F3F46]">
            {renderInline(numMatch[2], `ol-${i}`)}
          </div>
        </div>
      );
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      return (
        <div key={`ul-${i}`} className="flex items-start gap-2 my-1 pl-0.5">
          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#71717A] mt-2" />
          <div className="flex-1 text-[14.5px] leading-[1.72] text-[#3F3F46]">
            {renderInline(line.slice(2), `ul-${i}`)}
          </div>
        </div>
      );
    }

    return (
      <p
        key={`p-${i}`}
        className="text-[14.5px] leading-[1.72] text-[#3F3F46] my-1.5"
      >
        {renderInline(line, `p-${i}`)}
      </p>
    );
  });
}

export default function AskRightPanel({
  currentUserId,
  viewerProfile,
  isProfileViewOpen,
  activeProfileName,
  isOpen,
  onOpenChange,
  panelWidth,
  onPanelWidthChange,
  onNavigateSourceKeepingPanel,
  onOpenMentorProfileKeepingPanel,
  onAskMentorDirectly,
  onOpenDirectQuestion,
  onOpenMentorDirectoryKeepingPanel,
}: AskRightPanelProps) {
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isResizing, setIsResizing] = useState(false);

  const [scope, setScope] = useState<PanelSearchScope>('전체 기록');
  const [scopeMenuOpen, setScopeMenuOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [sessions, setSessions] = useState<AskConversationSession[]>(() =>
    getUserAskSessions(currentUserId)
  );
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const scopeDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSessions(getUserAskSessions(currentUserId));
  }, [currentUserId]);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) || null,
    [sessions, activeSessionId]
  );

  const pageContext = useMemo(
    () => detectCurrentPageContext(isProfileViewOpen, activeProfileName),
    [isProfileViewOpen, activeProfileName, isOpen]
  );

  const allProfilesMap = useMemo(() => getAllExtendedProfiles(), []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [inputValue, isOpen, activeSessionId]);

  useEffect(() => {
    if (!scopeMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        scopeDropdownRef.current &&
        !scopeDropdownRef.current.contains(e.target as Node)
      ) {
        setScopeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [scopeMenuOpen]);

  useEffect(() => {
    if (!isGenerating) {
      setLoadingStepIdx(0);
      return;
    }
    const t1 = setTimeout(() => setLoadingStepIdx(1), 650);
    const t2 = setTimeout(() => setLoadingStepIdx(2), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isGenerating]);

  useEffect(() => {
    if (!isResizing) return;
    const handleMouseMove = (e: MouseEvent) => {
      const nextWidth = Math.min(
        600,
        Math.max(320, window.innerWidth - e.clientX)
      );
      onPanelWidthChange(nextWidth);
    };
    const handleMouseUp = () => setIsResizing(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, onPanelWidthChange]);

  const handleStop = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsGenerating(false);
  };

  const handleSend = async (
    overrideText?: string,
    replaceFromMsgId?: string
  ) => {
    const questionText = (overrideText ?? inputValue).trim();
    if (!questionText || isGenerating) return;

    const latestPageContext = detectCurrentPageContext(
      isProfileViewOpen,
      activeProfileName
    );
    const retrievedDocs = retrieveScopedDocuments(
      questionText,
      scope,
      currentUserId,
      latestPageContext,
      6
    );

    const userMsg: AskTurnMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: questionText,
      scope,
      createdAt: new Date().toISOString(),
    };

    let targetSession: AskConversationSession;
    if (activeSession) {
      const baseMsgs = replaceFromMsgId
        ? activeSession.messages.slice(
            0,
            Math.max(
              0,
              activeSession.messages.findIndex((m) => m.id === replaceFromMsgId)
            )
          )
        : activeSession.messages;
      targetSession = {
        ...activeSession,
        updatedAt: new Date().toISOString(),
        messages: [...baseMsgs, userMsg],
      };
    } else {
      targetSession = {
        id: `ask-sess-${Date.now()}`,
        ownerUserId: currentUserId,
        title:
          questionText.slice(0, 28) + (questionText.length > 28 ? '...' : ''),
        updatedAt: new Date().toISOString(),
        messages: [userMsg],
      };
    }

    setSessions((prev) => {
      const exists = prev.some((s) => s.id === targetSession.id);
      return exists
        ? prev.map((s) => (s.id === targetSession.id ? targetSession : s))
        : [targetSession, ...prev];
    });
    setActiveSessionId(targetSession.id);
    if (!overrideText) setInputValue('');
    setIsGenerating(true);

    setTimeout(
      () => scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' }),
      50
    );

    if (retrievedDocs.length === 0) {
      const emptyAssistant: AskTurnMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: '',
        createdAt: new Date().toISOString(),
        sufficient: false,
        verifiedSources: [],
        followUpQuestions: [],
        recommendedMentorIds: recommendMentorsForQuery(
          questionText,
          [],
          viewerProfile
        ).map((m) => m.userId),
      };
      const finalized = {
        ...targetSession,
        updatedAt: new Date().toISOString(),
        messages: [...targetSession.messages, emptyAssistant],
      };
      saveUserAskSession(finalized);
      setSessions(getUserAskSessions(currentUserId));
      setIsGenerating(false);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    // 백엔드 서버(/api/ask-readme)가 있으면 우선 호출하고, 없으면 로컬 RAG 합성기로 즉시 답변 생성
    const buildFallbackAssistantMessage = (): AskTurnMessage => {
      const localResult = synthesizeLocalGroundedAnswer(
        questionText,
        retrievedDocs
      );
      const authorIds = localResult.verifiedSources
        .map((s) => s.authorId || '')
        .filter(Boolean);
      const mentors = recommendMentorsForQuery(
        questionText,
        authorIds,
        viewerProfile
      );

      return {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: localResult.answerMarkdown,
        createdAt: new Date().toISOString(),
        sufficient: true,
        verifiedSources: localResult.verifiedSources,
        followUpQuestions: localResult.followUpQuestions,
        recommendedMentorIds: mentors.map((m) => m.userId),
        feedback: null,
        savedToLibrary: false,
      };
    };

    try {
      const historyPayload = targetSession.messages
        .slice(0, -1)
        .filter((m) => m.content)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/ask-readme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          userId: currentUserId,
          question: questionText,
          history: historyPayload,
          contextDocs: retrievedDocs.map((d) => ({
            id: d.id,
            sourceType: d.sourceType,
            title: d.title,
            authorLabel: d.authorLabel,
            jobCategory: d.jobCategory,
            dateLabel: d.dateLabel,
            excerpt: d.excerpt,
            fullText: d.fullText,
          })),
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        // 백엔드 미연결 시 자연스러운 로딩 연출 후 로컬 근거 기반 AI 답변 출력
        await new Promise((r) => setTimeout(r, 700));
        const assistantMsg = buildFallbackAssistantMessage();
        const finalized = {
          ...targetSession,
          updatedAt: new Date().toISOString(),
          messages: [...targetSession.messages, assistantMsg],
        };
        saveUserAskSession(finalized);
        setSessions(getUserAskSessions(currentUserId));
        return;
      }

      const data = await res.json();
      const verifiedSources: VerifiedSourceItem[] = Array.isArray(
        data.verifiedSources
      )
        ? data.verifiedSources
        : [];
      const authorIds = verifiedSources
        .map((s) => s.authorId || '')
        .filter(Boolean);
      const mentors = recommendMentorsForQuery(
        questionText,
        authorIds,
        viewerProfile
      );

      const assistantMsg: AskTurnMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: data.answerMarkdown || '',
        createdAt: new Date().toISOString(),
        sufficient: Boolean(data.sufficient),
        verifiedSources,
        followUpQuestions: Array.isArray(data.followUpQuestions)
          ? data.followUpQuestions
          : [],
        recommendedMentorIds: mentors.map((m) => m.userId),
        feedback: null,
        savedToLibrary: false,
      };

      const finalized = {
        ...targetSession,
        updatedAt: new Date().toISOString(),
        messages: [...targetSession.messages, assistantMsg],
      };
      saveUserAskSession(finalized);
      setSessions(getUserAskSessions(currentUserId));
    } catch (err: unknown) {
      if ((err as Error)?.name === 'AbortError') {
        const stopped: AskTurnMessage = {
          id: `msg-a-${Date.now()}`,
          role: 'assistant',
          content: '답변 생성이 중단되었습니다.',
          createdAt: new Date().toISOString(),
          sufficient: true,
          verifiedSources: [],
        };
        const finalized = {
          ...targetSession,
          updatedAt: new Date().toISOString(),
          messages: [...targetSession.messages, stopped],
        };
        saveUserAskSession(finalized);
        setSessions(getUserAskSessions(currentUserId));
      } else {
        // StackBlitz 프론트엔드 전용 환경: 에러 문구 대신 검색된 선배 기록을 종합한 AI 답변 즉시 제공
        await new Promise((r) => setTimeout(r, 700));
        const assistantMsg = buildFallbackAssistantMessage();
        const finalized = {
          ...targetSession,
          updatedAt: new Date().toISOString(),
          messages: [...targetSession.messages, assistantMsg],
        };
        saveUserAskSession(finalized);
        setSessions(getUserAskSessions(currentUserId));
      }
    } finally {
      abortRef.current = null;
      setIsGenerating(false);
      setTimeout(
        () => scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' }),
        60
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (msg: AskTurnMessage) => {
    navigator.clipboard?.writeText(msg.content);
    setCopiedMsgId(msg.id);
    setTimeout(() => setCopiedMsgId(null), 1600);
  };

  const handleSaveLibrary = (question: string, msg: AskTurnMessage) => {
    if (!activeSession) return;
    saveToAskLibrary({
      id: `lib-${msg.id}`,
      ownerUserId: currentUserId,
      question,
      answerMarkdown: msg.content,
      sources: msg.verifiedSources || [],
      savedAt: new Date().toISOString(),
    });
    const updated: AskConversationSession = {
      ...activeSession,
      messages: activeSession.messages.map((m) =>
        m.id === msg.id ? { ...m, savedToLibrary: true } : m
      ),
    };
    saveUserAskSession(updated);
    setSessions(getUserAskSessions(currentUserId));
  };

  const handleFeedback = (msgId: string, val: 'up' | 'down') => {
    if (!activeSession) return;
    const updated: AskConversationSession = {
      ...activeSession,
      messages: activeSession.messages.map((m) =>
        m.id === msgId ? { ...m, feedback: m.feedback === val ? null : val } : m
      ),
    };
    saveUserAskSession(updated);
    setSessions(getUserAskSessions(currentUserId));
  };

  const renderScopeDropdown = (direction: 'down' | 'up') => (
    <div ref={scopeDropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setScopeMenuOpen((v) => !v)}
        className="h-7 px-2.5 rounded-[7px] border border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#FAFAFA] text-[12px] font-medium text-[#3F3F46] inline-flex items-center gap-1.5 transition-colors"
      >
        <span>{scope}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#71717A] transition-transform ${
            scopeMenuOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {scopeMenuOpen && (
        <div
          className={`absolute left-0 ${
            direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } w-40 py-1 rounded-[9px] border border-[#E4E4E7] bg-[#FFFFFF] shadow-sm z-30`}
        >
          {SCOPE_OPTIONS.map((opt) => {
            const selected = opt === scope;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setScope(opt);
                  setScopeMenuOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-[12.5px] flex items-center justify-between transition-colors ${
                  selected
                    ? 'bg-[#EEF2FF] text-[#254EDB] font-semibold'
                    : 'text-[#18181B] hover:bg-[#F4F4F5]'
                }`}
              >
                <span>{opt}</span>
                {selected && <Check className="w-3.5 h-3.5 text-[#254EDB]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  // 패널이 닫혀 있을 때: 오른쪽 최하단 원형 AI 캐릭터 버튼 + 왼쪽 안내 툴팁
  if (!isOpen) {
    return (
      <div
        data-ask-panel="true"
        style={{
          right: '24px',
          bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
        }}
        className="fixed z-40 flex items-center gap-2.5"
      >
        <div
          role="tooltip"
          className={`pointer-events-none px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E4E4E7] text-[13.5px] font-medium text-[#18181B] whitespace-nowrap shadow-xs transition-all duration-200 ${
            hoveredOrFocused
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-1.5'
          }`}
        >
          Ask readme<span className="text-[#254EDB]">.</span>에게 질문하기
        </div>

        <button
          type="button"
          aria-label="Ask readme.에게 질문하기"
          aria-expanded={isOpen}
          onMouseEnter={() => setHoveredOrFocused(true)}
          onMouseLeave={() => setHoveredOrFocused(false)}
          onFocus={() => setHoveredOrFocused(true)}
          onBlur={() => setHoveredOrFocused(false)}
          onClick={() => {
            setHoveredOrFocused(false);
            onOpenChange(true);
          }}
          className="group w-[50px] h-[50px] rounded-full bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#254EDB] transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#254EDB]/30"
        >
          <AskBookMascot
            size={28}
            className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
          />
        </button>
      </div>
    );
  }

  // 패널이 열려 있을 때: 오른쪽 AI 사이드 패널
  const effectiveStyle: React.CSSProperties = isFullscreen
    ? { width: '100vw' }
    : { width: `${panelWidth}px` };

  return (
    <aside
      data-ask-panel="true"
      aria-label="Ask readme. AI 어시스턴트"
      style={effectiveStyle}
      className={`fixed top-0 right-0 bottom-0 z-40 bg-[#FFFFFF] border-l border-[#E4E4E7] flex flex-col transition-[transform] duration-200 ${
        isFullscreen ? 'max-w-full' : 'max-w-full sm:max-w-[92vw]'
      }`}
    >
      {!isFullscreen && (
        <div
          role="separator"
          aria-orientation="vertical"
          title="드래그하여 패널 너비 조절 (320~600px)"
          onMouseDown={() => setIsResizing(true)}
          className="hidden lg:block absolute top-0 left-0 bottom-0 w-1.5 cursor-col-resize hover:bg-[#254EDB]/25 transition-colors z-10"
        />
      )}

      {/* ① 상단 헤더 */}
      <header className="shrink-0 h-13 px-4 border-b border-[#E4E4E7] flex items-center justify-between bg-[#FFFFFF]">
        <div className="flex items-center gap-2 min-w-0">
          <AskBookMascot size={20} />
          <span className="text-[15px] font-bold tracking-[-0.02em] text-[#18181B]">
            Ask readme<span className="text-[#254EDB]">.</span>
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="새 대화"
            onClick={() => {
              handleStop();
              setActiveSessionId(null);
              setHistoryOpen(false);
            }}
            className="h-7 px-2 rounded-[6px] hover:bg-[#F4F4F5] text-[12px] font-medium text-[#3F3F46] inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">새 대화</span>
          </button>

          <button
            type="button"
            title="검색 기록"
            onClick={() => setHistoryOpen((v) => !v)}
            className={`h-7 px-2 rounded-[6px] text-[12px] font-medium inline-flex items-center gap-1 ${
              historyOpen
                ? 'bg-[#EEF2FF] text-[#254EDB]'
                : 'hover:bg-[#F4F4F5] text-[#3F3F46]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">기록</span>
          </button>

          <button
            type="button"
            title={isFullscreen ? '사이드 패널로 축소' : '전체 화면 전환'}
            onClick={() => setIsFullscreen((v) => !v)}
            className="hidden sm:inline-flex w-7 h-7 rounded-[6px] hover:bg-[#F4F4F5] text-[#71717A] hover:text-[#18181B] items-center justify-center"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            title="닫기"
            aria-label="패널 닫기"
            onClick={() => {
              setIsFullscreen(false);
              onOpenChange(false);
            }}
            className="w-7 h-7 rounded-[6px] hover:bg-[#F4F4F5] text-[#71717A] hover:text-[#18181B] inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 이전 대화 기록 보기 */}
      {historyOpen ? (
        <div
          className={`flex-1 overflow-y-auto px-4 py-5 space-y-2 ${
            isFullscreen ? 'max-w-[760px] w-full mx-auto px-6' : ''
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F4F4F5]">
            <span className="text-[12.5px] font-semibold text-[#18181B]">
              내 이전 대화 기록 ({sessions.length})
            </span>
            <button
              type="button"
              onClick={() => setHistoryOpen(false)}
              className="text-[12px] text-[#254EDB] hover:underline"
            >
              돌아가기
            </button>
          </div>

          {sessions.length === 0 ? (
            <div className="py-12 text-center text-[13px] text-[#71717A]">
              저장된 이전 대화가 없습니다.
            </div>
          ) : (
            sessions.map((sess) => (
              <div
                key={sess.id}
                className={`p-3 rounded-[8px] border transition-colors ${
                  sess.id === activeSessionId
                    ? 'border-[#254EDB] bg-[#F8FAFF]'
                    : 'border-[#E4E4E7] hover:bg-[#FAFAFA]'
                }`}
              >
                {renamingId === sess.id ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={renameText}
                      onChange={(e) => setRenameText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && renameText.trim()) {
                          saveUserAskSession({
                            ...sess,
                            title: renameText.trim(),
                          });
                          setSessions(getUserAskSessions(currentUserId));
                          setRenamingId(null);
                        }
                      }}
                      autoFocus
                      className="flex-1 h-7 px-2 border border-[#D4D4D8] rounded text-[12.5px]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (renameText.trim()) {
                          saveUserAskSession({
                            ...sess,
                            title: renameText.trim(),
                          });
                          setSessions(getUserAskSessions(currentUserId));
                        }
                        setRenamingId(null);
                      }}
                      className="h-7 px-2 rounded bg-[#254EDB] text-[#FFFFFF] text-[11.5px]"
                    >
                      저장
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSessionId(sess.id);
                        setHistoryOpen(false);
                      }}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="text-[13px] font-medium text-[#18181B] truncate">
                        {sess.title}
                      </div>
                      <div className="text-[11px] text-[#71717A] mt-0.5">
                        {new Date(sess.updatedAt).toLocaleDateString('ko-KR')}
                      </div>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(sess.id);
                          setRenameText(sess.title);
                        }}
                        className="p-1 text-[#71717A] hover:text-[#18181B]"
                        title="제목 변경"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteUserAskSession(currentUserId, sess.id);
                          if (activeSessionId === sess.id)
                            setActiveSessionId(null);
                          setSessions(getUserAskSessions(currentUserId));
                        }}
                        className="p-1 text-[#71717A] hover:text-[#B91C1C]"
                        title="삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      ) : !activeSession ? (
        /* 대화 시작 전 초기 화면: 브랜드 중심 디자인 */
        <div className="flex-1 overflow-y-auto px-5 py-8 flex flex-col justify-center">
          <div
            className={`w-full mx-auto ${
              isFullscreen ? 'max-w-[760px]' : 'max-w-[540px]'
            }`}
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center mb-2">
                <Sparkles
                  className="w-5 h-5 text-[#254EDB]"
                  strokeWidth={1.9}
                />
              </div>
              <h1 className="text-[36px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18181B]">
                Ask readme<span className="text-[#254EDB]">.</span>
              </h1>
              <p className="mt-3 text-[15.5px] font-semibold tracking-[-0.01em] text-[#18181B]">
                선배들의 경험에서, 나만의 답을 찾다.
              </p>
              <p className="mt-1 text-[13px] text-[#71717A]">
                우리 학과 선배들이 남긴 기록을 바탕으로 답변합니다.
              </p>
            </div>

            {/* AI 질문 입력창 */}
            <div className="border border-[#D4D4D8] focus-within:border-[#254EDB] rounded-[12px] bg-[#FFFFFF] p-3.5 transition-colors">
              <textarea
                ref={textareaRef}
                rows={2}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="선배들에게 궁금했던 커리어 이야기를 질문해 보세요."
                className="w-full resize-none border-0 bg-transparent text-[14px] leading-[1.6] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none"
              />

              <div className="mt-2.5 pt-2.5 border-t border-[#F4F4F5] flex items-center justify-between gap-2">
                {renderScopeDropdown('down')}

                <button
                  type="button"
                  disabled={!inputValue.trim()}
                  onClick={() => handleSend()}
                  aria-label="질문 전송"
                  className="w-8 h-8 rounded-full bg-[#254EDB] hover:bg-[#1D3FB8] disabled:bg-[#E4E4E7] disabled:text-[#A1A1AA] text-[#FFFFFF] inline-flex items-center justify-center transition-colors shrink-0"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 추천 질문 */}
            <div className="mt-6">
              <div className="text-[12px] font-medium text-[#71717A] mb-2">
                이런 질문은 어떠세요?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {RECOMMENDED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setInputValue(q);
                      textareaRef.current?.focus();
                    }}
                    className="text-left px-3.5 py-2.5 rounded-[9px] border border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#A1A1AA] hover:bg-[#FAFAFA] text-[13px] leading-[1.45] text-[#18181B] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* 현재 페이지 활용하기 */}
            {pageContext.pageActions.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#F4F4F5]">
                <div className="text-[11.5px] font-medium text-[#71717A] mb-2">
                  현재 페이지 활용하기 · {pageContext.pageLabel}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pageContext.pageActions.map((actionText) => (
                    <button
                      key={actionText}
                      type="button"
                      onClick={() => {
                        if (actionText.includes('현재 페이지')) {
                          setScope('현재 페이지');
                        }
                        setInputValue(actionText);
                        textareaRef.current?.focus();
                      }}
                      className="h-8 px-3 rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFA] hover:border-[#254EDB] hover:bg-[#EEF2FF] hover:text-[#254EDB] text-[12.5px] font-medium text-[#3F3F46] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{actionText}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* 대화 시작 후 화면 */
        <>
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <div
              className={`w-full mx-auto space-y-6 ${
                isFullscreen ? 'max-w-[760px] px-2' : ''
              }`}
            >
              {activeSession.messages.map((msg, idx) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="pt-1">
                      <div className="text-[11px] text-[#71717A] mb-1">
                        {msg.scope || '전체 기록'}
                      </div>
                      <div className="p-3 rounded-[10px] bg-[#F4F4F5] text-[14px] font-semibold text-[#18181B] leading-[1.5]">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                const prevQuestion =
                  activeSession.messages
                    .slice(0, idx)
                    .reverse()
                    .find((m) => m.role === 'user')?.content || '';

                const sources = msg.verifiedSources || [];
                const mentors = (msg.recommendedMentorIds || [])
                  .map((id) => allProfilesMap[id])
                  .filter(Boolean)
                  .slice(0, 3);

                return (
                  <div key={msg.id} className="space-y-4">
                    {msg.errorMessage && (
                      <div className="p-3 rounded-[8px] border border-[#E4E4E7] bg-[#F4F4F5] flex items-start gap-2 text-[12.5px] text-[#3F3F46]">
                        <AlertCircle className="w-4 h-4 text-[#254EDB] shrink-0 mt-0.5" />
                        <span>{msg.errorMessage}</span>
                      </div>
                    )}

                    {msg.sufficient === false && !msg.errorMessage ? (
                      <div className="p-4 rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFA]">
                        <div className="text-[14.5px] font-bold text-[#18181B]">
                          아직 충분한 기록이 쌓이지 않았어요.
                        </div>
                        <p className="mt-1 text-[13px] leading-[1.6] text-[#3F3F46]">
                          입력하신 질문과 관련된 선배의 답변이나 멘토링 기록을
                          충분히 찾지 못했습니다. 해당 분야의 선배에게 직접
                          질문해 보는 건 어떨까요?
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={onOpenMentorDirectoryKeepingPanel}
                            className="h-8 px-2.5 rounded-[7px] border border-[#D4D4D8] bg-[#FFFFFF] text-[12px] font-medium text-[#18181B]"
                          >
                            관련 선배 찾아보기
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenDirectQuestion(prevQuestion)}
                            className="h-8 px-2.5 rounded-[7px] bg-[#254EDB] text-[#FFFFFF] text-[12px] font-semibold"
                          >
                            직접 질문 등록하기
                          </button>
                        </div>
                      </div>
                    ) : (
                      msg.content && (
                        <div>
                          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#254EDB] mb-1.5">
                            <AskBookMascot size={15} />
                            <span>Ask readme.</span>
                          </div>

                          <div>
                            {renderMarkdownWithCitations(
                              msg.content,
                              sources,
                              onNavigateSourceKeepingPanel
                            )}
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-[#F4F4F5] flex flex-wrap items-center justify-between gap-1.5">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleCopy(msg)}
                                className="h-7 px-2 rounded-[6px] border border-[#E4E4E7] hover:bg-[#F4F4F5] text-[11.5px] text-[#3F3F46] inline-flex items-center gap-1"
                              >
                                {copiedMsgId === msg.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#254EDB]" />
                                    복사됨
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    복사
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleSaveLibrary(prevQuestion, msg)
                                }
                                className={`h-7 px-2 rounded-[6px] border text-[11.5px] inline-flex items-center gap-1 ${
                                  msg.savedToLibrary
                                    ? 'border-[#254EDB] bg-[#EEF2FF] text-[#254EDB] font-medium'
                                    : 'border-[#E4E4E7] hover:bg-[#F4F4F5] text-[#3F3F46]'
                                }`}
                              >
                                <Bookmark className="w-3 h-3" />
                                {msg.savedToLibrary ? '저장됨' : '내 서재'}
                              </button>

                              <button
                                type="button"
                                disabled={isGenerating}
                                onClick={() => handleSend(prevQuestion, msg.id)}
                                className="h-7 px-2 rounded-[6px] border border-[#E4E4E7] hover:bg-[#F4F4F5] text-[11.5px] text-[#3F3F46] inline-flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                재생성
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleFeedback(msg.id, 'up')}
                                aria-label="도움이 됐어요"
                                className={`w-7 h-7 rounded-[6px] border inline-flex items-center justify-center ${
                                  msg.feedback === 'up'
                                    ? 'border-[#254EDB] bg-[#EEF2FF] text-[#254EDB]'
                                    : 'border-[#E4E4E7] text-[#71717A]'
                                }`}
                              >
                                <ThumbsUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleFeedback(msg.id, 'down')}
                                aria-label="도움이 되지 않았어요"
                                className={`w-7 h-7 rounded-[6px] border inline-flex items-center justify-center ${
                                  msg.feedback === 'down'
                                    ? 'border-[#18181B] bg-[#F4F4F5] text-[#18181B]'
                                    : 'border-[#E4E4E7] text-[#71717A]'
                                }`}
                              >
                                <ThumbsDown className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    )}

                    {sources.length > 0 && (
                      <div className="pt-3 border-t border-[#E4E4E7]">
                        <div className="text-[12px] font-bold text-[#18181B] mb-2">
                          참고한 선배 답변 및 기록
                        </div>
                        <div className="space-y-2">
                          {sources.map((src) => (
                            <div
                              key={`${msg.id}-src-${src.citeNumber}`}
                              className="p-3 rounded-[8px] border border-[#E4E4E7] bg-[#FFFFFF]"
                            >
                              <div className="flex items-center justify-between text-[11px] mb-1">
                                <span className="font-semibold text-[#254EDB]">
                                  [{src.citeNumber}] {src.sourceType}
                                </span>
                                <span className="text-[#71717A]">
                                  {src.dateLabel}
                                </span>
                              </div>
                              <div className="text-[13px] font-semibold text-[#18181B] line-clamp-1">
                                {src.title}
                              </div>
                              <div className="text-[11.5px] text-[#71717A] mt-0.5">
                                {src.authorLabel} · {src.jobCategory}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigateSourceKeepingPanel(src)
                                }
                                className="mt-2 text-[11.5px] font-semibold text-[#254EDB] hover:underline"
                              >
                                {src.sourceType === '선배 답변'
                                  ? '원문 보기 →'
                                  : '아카이브 보기 →'}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mentors.length > 0 && (
                      <div className="pt-3 border-t border-[#E4E4E7]">
                        <div className="text-[12px] font-bold text-[#18181B] mb-2">
                          더 구체적인 이야기를 듣고 싶다면
                        </div>
                        <div className="space-y-2">
                          {mentors.map((mentor) => {
                            const companyOrInd =
                              mentor.privacy?.showCompanyName && mentor.company
                                ? mentor.company
                                : mentor.industry || '현직 멘토';
                            return (
                              <div
                                key={`${msg.id}-m-${mentor.userId}`}
                                className="p-3 rounded-[8px] border border-[#E4E4E7] bg-[#FFFFFF] flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="text-[13px] font-bold text-[#18181B] truncate">
                                    {mentor.name}{' '}
                                    <span className="font-normal text-[11.5px] text-[#71717A]">
                                      · {mentor.studentId}
                                    </span>
                                  </div>
                                  <div className="text-[11.5px] text-[#3F3F46] truncate">
                                    {companyOrInd} · {mentor.currentJob}
                                  </div>
                                  <div className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#71717A]">
                                    <UserCheck className="w-3 h-3 text-[#254EDB]" />
                                    <span>
                                      {mentor.coffeeChatAvailable
                                        ? '질문·커피챗 가능'
                                        : '질문 가능'}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex flex-col gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onOpenMentorProfileKeepingPanel(
                                        mentor.userId
                                      )
                                    }
                                    className="h-6.5 px-2.5 rounded-[5px] border border-[#D4D4D8] hover:bg-[#F4F4F5] text-[11px] font-medium text-[#3F3F46]"
                                  >
                                    프로필
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onAskMentorDirectly(mentor, prevQuestion)
                                    }
                                    className="h-6.5 px-2.5 rounded-[5px] bg-[#254EDB] hover:bg-[#1D3FB8] text-[11px] font-semibold text-[#FFFFFF] inline-flex items-center gap-1"
                                  >
                                    <MessageSquarePlus className="w-3 h-3" />
                                    질문
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {(msg.followUpQuestions?.length || 0) > 0 && (
                      <div className="pt-2 space-y-1.5">
                        <div className="text-[11.5px] font-medium text-[#71717A]">
                          이어서 질문하기
                        </div>
                        {msg.followUpQuestions!.slice(0, 3).map((fq) => (
                          <button
                            key={fq}
                            type="button"
                            disabled={isGenerating}
                            onClick={() => handleSend(fq)}
                            className="w-full text-left px-3 py-2 rounded-[7px] border border-[#E4E4E7] hover:border-[#254EDB] text-[12.5px] text-[#18181B] flex items-center justify-between gap-2"
                          >
                            <span>{fq}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#254EDB] shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isGenerating && (
                <div className="p-3.5 rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFA] space-y-2.5">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#254EDB]">
                    <span className="w-2 h-2 rounded-full bg-[#254EDB] animate-pulse" />
                    <span>{LOADING_STEPS[loadingStepIdx]}</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-3 bg-[#E4E4E7] rounded w-3/4 animate-pulse" />
                    <div className="h-3 bg-[#E4E4E7] rounded w-full animate-pulse" />
                    <div className="h-3 bg-[#E4E4E7] rounded w-4/5 animate-pulse" />
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>
          </div>

          <footer
            style={{
              paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
            }}
            className="shrink-0 border-t border-[#E4E4E7] bg-[#FFFFFF] px-4 pt-3"
          >
            <div
              className={`w-full mx-auto ${
                isFullscreen ? 'max-w-[760px]' : ''
              }`}
            >
              <div className="border border-[#D4D4D8] focus-within:border-[#254EDB] rounded-[11px] bg-[#FFFFFF] p-2.5 transition-colors">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="선배들에게 궁금했던 커리어 이야기를 질문해 보세요."
                  className="w-full resize-none border-0 bg-transparent text-[14px] leading-[1.55] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none"
                />

                <div className="mt-2 pt-2 border-t border-[#F4F4F5] flex items-center justify-between gap-2">
                  {renderScopeDropdown('up')}

                  {isGenerating ? (
                    <button
                      type="button"
                      onClick={handleStop}
                      aria-label="답변 생성 중단"
                      className="w-8 h-8 rounded-full bg-[#18181B] text-[#FFFFFF] inline-flex items-center justify-center shrink-0"
                    >
                      <Square className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!inputValue.trim()}
                      onClick={() => handleSend()}
                      aria-label="질문 전송"
                      className="w-8 h-8 rounded-full bg-[#254EDB] hover:bg-[#1D3FB8] disabled:bg-[#E4E4E7] disabled:text-[#A1A1AA] text-[#FFFFFF] inline-flex items-center justify-center transition-colors shrink-0"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </aside>
  );
}
