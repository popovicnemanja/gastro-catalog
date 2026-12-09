/** Linijski crtež vrganja – koristi se u praznim okvirima za fotografije. */
export function MushroomLine({ className, size = 16 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 60 60" width={`${size}mm`} height={`${size}mm`} className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 29.5C9.5 16.5 19 10 30 10s20.5 6.5 21 19.5c.1 2-2.2 3.2-6 3.6-4.6.5-10 .6-15 .6s-10.4-.1-15-.6c-3.8-.4-6.1-1.6-6-3.6z" />
        <path d="M14.5 23.5c3-5.5 8.5-8.6 15.5-8.6" opacity=".55" />
        <path d="M23.6 33.6c-.6 4.2-2.6 9.4-3.2 13.2-.5 3.3.9 5.6 4.4 6.4 3.4.8 7.4.8 10.6 0 3.6-.9 4.9-3.1 4.4-6.4-.6-3.8-2.6-9-3.2-13.2" />
        <path d="M26.5 38.5c1.6.5 5.4.5 7 0M25.2 43.2c2 .6 7.6.6 9.6 0" opacity=".45" />
        <path d="M6 53.5h48" opacity=".6" />
      </g>
    </svg>
  );
}
