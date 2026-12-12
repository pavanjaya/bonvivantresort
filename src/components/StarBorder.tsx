// The star border from the brand guideline (Patterns): a cluster of four small
// stars, then one larger star, repeated.
const STAR =
  "M202.99 106.07L221.065 154.937C222.828 159.686 225.595 163.999 229.177 167.581C232.759 171.163 237.072 173.93 241.821 175.693L290.688 193.769L241.821 211.844C237.069 213.602 232.754 216.367 229.171 219.95C225.589 223.533 222.823 227.848 221.065 232.6L202.99 281.439L184.914 232.6C183.162 227.849 180.403 223.534 176.825 219.951C173.247 216.368 168.935 213.602 164.187 211.844L115.32 193.769L164.187 175.693C168.932 173.93 173.241 171.162 176.819 167.58C180.396 163.998 183.157 159.685 184.914 154.937L202.99 106.07Z";

const TILE = 35;

// size is the star's width; the path above is 175.37 wide around its centre.
function star(x: number, y: number, size: number) {
  return (
    <path
      key={`${x}-${y}`}
      d={STAR}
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
