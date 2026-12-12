import { STAR_PATH } from "@/lib/mark";

// The star border from the brand guideline (Patterns): a cluster of four small
// stars, then one larger star, repeated.
const TILE = 35;

// size is the star's width; the path above is 175.37 wide around its centre.
function star(x: number, y: number, size: number) {
  return (
    <path
      key={`${x}-${y}`}
      d={STAR_PATH}
      transform={`translate(${x} ${y}) scale(${size / 175.37}) translate(-202.99 -193.755)`}
    />
  );
}

export default function StarBorder({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`block h-4 w-full ${className}`}>
      <defs>
        {/* Offset so that a large star always sits in the middle. */}
        <pattern
          id="star-border"
          x="50%"
          width={TILE}
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform={`translate(${-TILE / 2} 0)`}
        >
          <g fill="currentColor">
            {star(TILE / 2, 8, 13)}
            {[4.25, TILE - 4.25].flatMap((x) => [
              star(x, 4, 6),
              star(x, 12, 6),
            ])}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star-border)" />
    </svg>
  );
}
