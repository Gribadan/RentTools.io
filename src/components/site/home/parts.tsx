export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Renders "between **Airbnb**" with the starred words in bold and keeps line breaks. */
export function Rich({ text }: { text: string }) {
  return text.split("**").map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}
