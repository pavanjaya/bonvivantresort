// Interlocked wedding rings, drawn to match the thin Phosphor icons
// (256 grid, 8 unit stroke), since that set has no rings.
export default function RingsIcon({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={8}
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="96" cy="152" r="60" />
      <circle cx="160" cy="152" r="60" />
      <path d="M160 92 138 66l12-18h20l12 18Z" />
    </svg>
  );
}
