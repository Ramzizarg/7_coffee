/** Tasse à café : corps, anse, liseré boisson, soucoupe, vapeur. */
export function CoffeeCupIcon({ className = "h-10 w-10 shrink-0" }: { className?: string } = {}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 9h10v3.2a2.5 2.5 0 0 1-2.5 2.5H7.5A2.5 2.5 0 0 1 5 12.2V9Z" />
      <path d="M16.5 9.5H18a2.5 2.5 0 0 1 0 5h-1.5" />
      <path d="M6.5 10.5h6.5" className="opacity-40" strokeWidth="1.15" />
      <path d="M5.5 18.2h13" className="opacity-45" strokeWidth="1.15" />
      <path d="M8.2 3.2c.35.95.9 1.5 1.2 1.9M12 2.2c.35 1.1.9 1.8 1.2 2.2M15.8 3.2c-.35.95-.9 1.5-1.2 1.9" strokeWidth="1.2" />
    </svg>
  );
}

export function BeanIcon({ className = "h-4 w-4 shrink-0" }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 3C6.5 3 3 7.1 3 12c0 5.6 4 9 9 9s9-3.4 9-9c0-4.9-3.5-9-9-9Z" />
      <path d="M12.4 3.2c2.7 2.8 2.8 14.6-1.1 17.6" />
    </svg>
  );
}

export function LeafIcon({ className = "h-4 w-4 shrink-0" }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M19.8 4.2c-7.4.1-12 2.8-14.4 8.2-1 2.3-.8 4.7.5 6.9 2.2 1.3 4.6 1.5 6.9.5 5.4-2.4 8.1-7 8.2-14.4-.4-.8-.4-.8-1.2-1.2Z" />
      <path d="M6.5 17.5c2.9-2.9 6.2-5.2 10-6.8" />
    </svg>
  );
}

export function LocationIcon({ className = "h-4 w-4 shrink-0" }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1 1 13 0c0 5.7-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

export function NavChevron({ className = "h-5 w-5" }: { className?: string } = {}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M10 7l5 5-5 5" />
    </svg>
  );
}

export function MarkSevenIcon({ className = "h-16 w-16 text-white" }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 56 72" className={className} fill="currentColor" aria-hidden>
      <path d="M8 10h40v12H8V10Z M8 22h7v18H8V22Z M28 22h20L24 62H10L28 22Z" />
    </svg>
  );
}

export function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden>
      <span
        className={`absolute h-0.5 w-[1.125rem] rounded-full bg-current transition-[transform,opacity] duration-200 ease-out ${
          open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
        }`}
      />
      <span
        className={`absolute h-0.5 w-[1.125rem] rounded-full bg-current transition-[transform,opacity] duration-150 ease-out ${
          open ? "scale-x-0 opacity-0" : "translate-y-0 opacity-100"
        }`}
      />
      <span
        className={`absolute h-0.5 w-[1.125rem] rounded-full bg-current transition-[transform,opacity] duration-200 ease-out ${
          open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
        }`}
      />
    </span>
  );
}
