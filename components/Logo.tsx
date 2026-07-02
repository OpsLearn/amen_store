export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sun */}
      <circle cx="100" cy="115" r="55" fill="#D4A017" />
      {/* Ground mound */}
      <ellipse cx="100" cy="170" rx="70" ry="22" fill="#2D3A2E" />
      {/* Left palm trunk */}
      <path d="M75 165 Q65 130 60 100 Q58 85 65 75" stroke="#2D3A2E" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Right palm trunk */}
      <path d="M120 165 Q130 130 138 100 Q142 85 135 72" stroke="#2D3A2E" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Left palm leaves */}
      <path d="M65 75 Q45 55 30 60 Q50 70 55 85" fill="#2D3A2E" />
      <path d="M65 75 Q55 50 65 38 Q68 58 72 72" fill="#2D3A2E" />
      <path d="M65 75 Q80 50 85 42 Q78 62 72 75" fill="#2D3A2E" />
      <path d="M65 75 Q35 72 28 80 Q48 78 58 85" fill="#2D3A2E" />
      {/* Right palm leaves */}
      <path d="M135 72 Q155 52 170 57 Q150 67 145 82" fill="#2D3A2E" />
      <path d="M135 72 Q145 47 135 35 Q132 55 128 69" fill="#2D3A2E" />
      <path d="M135 72 Q120 47 115 39 Q122 59 128 72" fill="#2D3A2E" />
      <path d="M135 72 Q165 69 172 77 Q152 75 142 82" fill="#2D3A2E" />
    </svg>
  );
}
