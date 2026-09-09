/**
 * Neutral placeholder used wherever a real product/article image doesn't exist yet
 * (no product currently has image_url set). Deliberately plain -- not a fabricated
 * product photo or stock image, just a clean occupied slot the real asset can later
 * replace without any layout change.
 */
export function ImagePlaceholder({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-sand ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="text-dusty-blue/60">
        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </div>
  );
}
