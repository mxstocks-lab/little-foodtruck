import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-noir-2 transition-colors group-hover:border-gold">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold-2" fill="none">
          <path
            d="M12 2c-3 3-3 6 0 9s3 6 0 9c3 3 8-1 8-6 0-4-3-6-3-9 0 3-2 4-2 6 0-4-3-6-3-9z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="font-display text-[15px] font-semibold tracking-[0.08em] text-milk">
          LITTLE
        </span>
        <span className="text-[9px] tracking-[0.35em] text-gold/70">FOODTRUCK</span>
      </span>
    </Link>
  );
}
