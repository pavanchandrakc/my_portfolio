export default function AmbientMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050505]"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="mesh-teal-tl" cx="20%" cy="25%" r="55%">
            <stop offset="0%" stopColor="#0e2a2a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mesh-slate-br" cx="82%" cy="68%" r="60%">
            <stop offset="0%" stopColor="#1a1f2c" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mesh-teal-bottom" cx="55%" cy="105%" r="45%">
            <stop offset="0%" stopColor="#1c2a2a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
          <filter id="mesh-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="60" />
          </filter>
        </defs>
        <g filter="url(#mesh-blur)" opacity="0.26">
          <rect width="1600" height="1000" fill="url(#mesh-teal-tl)" />
          <rect width="1600" height="1000" fill="url(#mesh-slate-br)" />
          <rect width="1600" height="1000" fill="url(#mesh-teal-bottom)" />
        </g>
      </svg>
    </div>
  );
}
