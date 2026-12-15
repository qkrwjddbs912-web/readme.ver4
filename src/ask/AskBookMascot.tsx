import React from 'react';

interface AskBookMascotProps {
  size?: number;
  className?: string;
}

export default function AskBookMascot({ size = 26, className = '' }: AskBookMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* 펼쳐진 책 외곽 라인 (미니멀 흑백) */}
      <path
        d="M4.5 9.5C4.5 8.67157 5.17157 8 6 8H12.5C14.433 8 16 9.567 16 11.5V24.5C16 23.1193 14.8807 22 13.5 22H6C5.17157 22 4.5 21.3284 4.5 20.5V9.5Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 9.5C27.5 8.67157 26.8284 8 26 8H19.5C17.567 8 16 9.567 16 11.5V24.5C16 23.1193 17.1193 22 18.5 22H26C26.8284 22 27.5 21.3284 27.5 20.5V9.5Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 책 하단 페이지 두께선 */}
      <path
        d="M6.5 24.5H13.5C14.7 24.5 15.6 25.1 16 26C16.4 25.1 17.3 24.5 18.5 24.5H25.5"
        stroke="#18181B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* 왼쪽 페이지 작은 눈 */}
      <circle cx="10.2" cy="14.2" r="1.25" fill="#18181B" />
      {/* 오른쪽 페이지 작은 눈 */}
      <circle cx="21.8" cy="14.2" r="1.25" fill="#18181B" />

      {/* 중앙에 걸친 온화한 미소 */}
      <path
        d="M13.6 17.3C14.3 18.3 15.1 18.7 16 18.7C16.9 18.7 17.7 18.3 18.4 17.3"
        stroke="#18181B"
        strokeWidth="1.55"
        strokeLinecap="round"
      />

      {/* 코발트 블루(#254EDB) 4각 별 포인트 */}
      <path
        d="M26.2 2.2L27.05 4.45L29.3 5.3L27.05 6.15L26.2 8.4L25.35 6.15L23.1 5.3L25.35 4.45L26.2 2.2Z"
        fill="#254EDB"
      />
    </svg>
  );
}