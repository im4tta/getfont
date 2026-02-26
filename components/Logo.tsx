'use client'

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" />
      
      {/* Letter F stylized as font */}
      <path
        d="M 30 25 L 70 25 L 70 35 L 42 35 L 42 42 L 65 42 L 65 52 L 42 52 L 42 75"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Small dots for design accent */}
      <circle cx="72" cy="28" r="3" fill="white" opacity="0.8" />
      <circle cx="68" cy="45" r="3" fill="white" opacity="0.8" />
    </svg>
  )
}
