/** The word of a heading that carries the hand-drawn line. */
export function Accent({ children }: { children: string }) {
  return (
    <em>
      {children}
      <svg viewBox="0 0 220 10" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="100" d="M2 6 Q 55 1, 110 5 T 218 5" />
      </svg>
    </em>
  );
}

/** Renders "Welcome *back*." with the starred word as the accent. */
export function Headline({ text }: { text: string }) {
  return text.split("*").map((part, index) => (index % 2 ? <Accent key={index}>{part}</Accent> : part));
}
