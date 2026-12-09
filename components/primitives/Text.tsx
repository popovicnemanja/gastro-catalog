import { Fragment } from "react";

/**
 * Prikazuje tekst i automatski označava privremeni sadržaj u [UGLASTIM ZAGRADAMA].
 * Kada se placeholder zameni stvarnim tekstom, oznaka nestaje sama.
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span key={i} className="ph">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
