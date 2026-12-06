export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-diner-amber bg-primary text-primary-foreground shadow-sm"
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-7 w-7 fill-current">
          {/* Toasted crown bun */}
          <path d="M7 15.5C7 10.6 11.9 7.5 18 7.5C24.1 7.5 29 10.6 29 15.5H7Z" />
          {/* Melted cheese + smashed patty */}
          <rect x="6" y="17.5" width="24" height="3.2" rx="1.6" className="fill-diner-amber" />
          <rect x="6.5" y="21.5" width="23" height="2.8" rx="1.4" />
          {/* Bottom bun */}
          <path d="M8 25.8H28C28 27.6 26.4 28.8 24.4 28.8H11.6C9.6 28.8 8 27.6 8 25.8Z" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight uppercase sm:text-xl">
          Jimbo&apos;s
        </span>
        {!compact && (
          <span className="truncate text-[10px] font-semibold tracking-normal text-muted-foreground uppercase sm:text-[11px] sm:tracking-wider">
            Hamburger Palace • Est. 1970
          </span>
        )}
      </span>
    </span>
  );
}