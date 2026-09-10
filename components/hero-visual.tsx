/**
 * Placeholder container for the hero's final artwork (a commissioned abstract visual --
 * lens/focus/perspective, overlapping translucent forms -- not yet delivered). This is
 * deliberately NOT that final piece: it's a soft, editorial-feeling slot (two blurred,
 * overlapping tinted forms in navy/dusty-blue, no strokes or literal geometry) sized and
 * framed so the real asset can drop in later without touching the hero layout. The earlier
 * thin concentric-ring version read as a technical/wireframe diagram, which is exactly
 * what this replaces.
 */
export function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-sand bg-off-white">
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-navy/[0.07] blur-3xl" />
      <div className="absolute -bottom-14 -left-10 h-64 w-64 rounded-full bg-dusty-blue/[0.16] blur-3xl" />
    </div>
  );
}
