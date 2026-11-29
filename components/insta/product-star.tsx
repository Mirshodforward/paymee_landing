import { useId } from "react";

const tones = {
  stars: { fill: ["#ffe45c", "#ffcb2e", "#ffb300"], edge: ["#f09a00", "#f07f00"], shine: "#fff6c8" },
  premium: { fill: ["#6b93ff", "#976fff", "#e46ace"], edge: ["#5a7cf0", "#c04fb0"], shine: "#e6ecff" },
};

const starPath =
  "m6.02 4.99 2.21-4.42c.25-.51.86-.72 1.37-.46.2.1.36.27.46.47l2.08 4.26c.17.34.5.58.88.63l4.36.52c.59.08 1.02.62.95 1.22-.03.24-.14.47-.32.65l-3.45 3.42c-.14.13-.2.33-.18.53l.57 4.61c.09.66-.38 1.27-1.03 1.35-.25.03-.5-.02-.72-.14l-3.64-2c-.26-.14-.58-.15-.85-.01l-3.77 1.95c-.53.27-1.18.06-1.45-.48-.11-.2-.14-.43-.11-.65l.3-2.12c.15-1.04.79-1.93 1.71-2.41l4.19-2.15c.11-.06.15-.2.1-.31-.05-.09-.14-.14-.24-.12l-5.12.74c-.78.11-1.58-.11-2.19-.62l-1.71-1.4c-.49-.4-.56-1.12-.17-1.62.19-.22.45-.37.74-.41l4.38-.57c.28-.03.52-.21.65-.46z";

const sparks = [
  { x: 8, y: 11, size: 10, delay: "-1s" },
  { x: 52, y: 8, size: 9, delay: "-2.1s" },
  { x: 4, y: 46, size: 9, delay: "-1.7s" },
  { x: 55, y: 51, size: 11, delay: "-.4s" },
];

export function ProductStar({ tone }: { tone: keyof typeof tones }) {
  const id = useId();
  const { fill, edge, shine } = tones[tone];
  const path = `${id}-path`;
  const face = `${id}-face`;
  const stroke = `${id}-stroke`;
  const clip = `${id}-clip`;
  const symbol = `${id}-star`;

  return (
    <svg className={`ig-product-star is-${tone}`} viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">
      <defs>
        <path id={path} d={starPath} />
        <linearGradient id={face} x1="25%" x2="75%" y1="1%" y2="108%">
          <stop stopColor={fill[0]} />
          <stop offset={tone === "stars" ? ".55" : ".5"} stopColor={fill[1]} />
          <stop offset="1" stopColor={fill[2]} />
        </linearGradient>
        <linearGradient id={stroke} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor={edge[0]} />
          <stop offset="1" stopColor={edge[1]} />
        </linearGradient>
        <clipPath id={clip}><use href={`#${path}`} /></clipPath>
        <symbol id={symbol} viewBox="0 0 21 21">
          <g transform="translate(1.33 1.61)">
            <use href={`#${path}`} fill={shine} />
            <g clipPath={`url(#${clip})`}>
              <use href={`#${path}`} fill={`url(#${face})`} transform="translate(.7 .7)" />
            </g>
            <use href={`#${path}`} fill="none" stroke={`url(#${stroke})`} strokeWidth=".8" />
          </g>
        </symbol>
      </defs>
      {sparks.map(({ x, y, size, delay }) => (
        <use key={x} className="ig-product-spark" href={`#${symbol}`} x={x} y={y} width={size} height={size} style={{ animationDelay: delay }} />
      ))}
      <use className="ig-product-star-main" href={`#${symbol}`} x="12" y="12" width="48" height="48" />
    </svg>
  );
}
