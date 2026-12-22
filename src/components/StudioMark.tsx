export function StudioMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#141418"
        stroke="rgba(255,255,255,0.14)"
      />
      {/* Stylized crescent moon + film aperture ring */}
      <path
        d="M19.8 8.7A7.8 7.8 0 1 0 23.3 19a6.2 6.2 0 1 1-3.5-10.3Z"
        fill="#f4f4f5"
      />
      <circle cx="20.6" cy="11.4" r="1.4" fill="#fbbf24" />
    </svg>
  )
}
