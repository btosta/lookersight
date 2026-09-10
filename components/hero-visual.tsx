/**
 * Restrained abstract mark for the hero's right column -- overlapping, off-center
 * rings suggesting focus/depth without being a literal lens, camera, or eye. Navy +
 * dusty blue only, mostly transparent strokes so it reads as a quiet editorial graphic
 * rather than an illustration competing with the headline. Not the brand symbol itself
 * (see components/logo.tsx) -- purely a hero-section accent.
 */
export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 420 420"
      aria-hidden="true"
      className="h-auto w-full max-w-sm text-navy"
    >
      <circle cx="230" cy="190" r="150" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <circle cx="230" cy="190" r="112" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <circle cx="205" cy="215" r="72" fill="none" stroke="var(--color-dusty-blue)" strokeWidth="1.25" opacity="0.5" />
      <circle cx="205" cy="215" r="36" fill="var(--color-dusty-blue)" opacity="0.12" />
      <circle cx="205" cy="215" r="36" fill="none" stroke="var(--color-dusty-blue)" strokeWidth="1.25" opacity="0.6" />
      <circle cx="205" cy="215" r="4" fill="var(--color-navy)" opacity="0.8" />
    </svg>
  );
}
