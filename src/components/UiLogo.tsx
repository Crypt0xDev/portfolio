import { useId } from 'react';

export function UiLogo({
  className,
  withBackground = false,
}: {
  className?: string;
  withBackground?: boolean;
}) {
  const id = useId();

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {withBackground && <rect width="32" height="32" rx="9" fill="#07080c" />}
      <path
        d="M9.5 24 L16 8 L22.5 24"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="19" r="2.1" fill="#22d3ee" />
    </svg>
  );
}
