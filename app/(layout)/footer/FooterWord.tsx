/** Where each letter starts in the word and how wide it is. */
const LETTERS = [
  ["F", -22, 180.6],
  ["i", 158.6, 75],
  ["t", 233.6, 109.6],
  ["N", 343.1, 229.1],
  ["e", 572.2, 171.9],
  ["s", 744.1, 150.3],
  ["t", 894.4, 109.6],
] as const;

/** The name across the whole width, cut by the bottom edge. */
const FooterWord = () => (
  <svg viewBox="0 0 1000 200" aria-hidden className="block w-full">
    <defs>
      {/* Measured on the drawing, not the letters, whose lower part is cut off. */}
      <linearGradient id="footer-word" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="10">
        <stop offset="0" stopColor="#b8f5f3" />
        <stop offset="0.45" stopColor="#00dbdb" />
        <stop offset="1" stopColor="#006f80" />
      </linearGradient>
    </defs>
    {LETTERS.map(([letter, x, width]) => (
      <text
        key={x}
        x={x}
        y="232"
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        fill="url(#footer-word)"
        className="text-[300px] font-bold"
      >
        {letter}
      </text>
    ))}
  </svg>
);

export default FooterWord;
