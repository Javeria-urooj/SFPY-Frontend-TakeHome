/**
 * Safepay dark logo (public/branding/safepay-logo-dark.svg) inlined without its
 * background plate, so it sits directly on the sidebar and uses the app font.
 */
export function SafepayLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="30 18 178 44" role="img" aria-label="Safepay">
      <g transform="translate(24,16)">
        <path
          d="M24 4c10 0 18 3.6 18 8v16c0 7.2-8 13.6-18 16-10-2.4-18-8.8-18-16V12c0-4.4 8-8 18-8z"
          fill="#8E6BFF"
        />
        <path
          d="M24 14c4.418 0 8 2.239 8 5v2c0 3.761-3.582 5-8 5s-8-1.239-8-5v-2c0-2.761 3.582-5 8-5z"
          fill="#FFFFFF"
          opacity="0.9"
        />
      </g>
      <text
        x="86"
        y="52"
        fill="#FFFFFF"
        fontSize="32"
        fontWeight="650"
        letterSpacing="-0.5"
        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
      >
        Safepay
      </text>
    </svg>
  );
}
