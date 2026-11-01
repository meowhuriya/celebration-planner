"use client";

/**
 * Small "Celebrate" trigger button component.
 * Dispatches a particle burst on the hero background canvas.
 * High-contrast warm button in espresso, maroon, and ivory.
 */
export function CelebrateBurstButton({
  onBurst,
  className = "",
}: {
  onBurst?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onBurst}
      className={`shadow-2xs backdrop-blur-xs group inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC8] bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-semibold text-[#2B1B14] transition-all hover:border-[#5B1A2B] hover:bg-white hover:text-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B] focus:ring-offset-1 active:scale-95 ${className}`}
      aria-label="Celebrate with a particle burst"
    >
      <span
        className="transition-transform duration-300 group-hover:scale-125"
        aria-hidden="true"
      >
        ✨
      </span>
      <span>Celebrate</span>
    </button>
  );
}

export default CelebrateBurstButton;
