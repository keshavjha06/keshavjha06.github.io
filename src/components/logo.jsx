// A "K" picked out of a 5x5 grid of test results. public/favicon.svg uses the same grid.
const ROWS = ['X..X.', 'X.X..', 'XX...', 'X.X..', 'X..X.'];

const Logo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 5 5" fill="currentColor" aria-hidden="true">
    {ROWS.flatMap((row, y) =>
      [...row].map((cell, x) => (
        <rect
          key={`${x}${y}`}
          x={x + 0.08}
          y={y + 0.08}
          width="0.84"
          height="0.84"
          opacity={cell === 'X' ? 1 : 0.12}
        />
      )),
    )}
  </svg>
);

export default Logo;
