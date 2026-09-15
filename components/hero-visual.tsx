import Image from "next/image";

/** The homepage hero's commissioned abstract artwork -- an overlapping-circles, lens/focus
 * motif in navy and dusty-blue that echoes the "look closer" brand idea. */
export function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-sand bg-sand">
      <Image
        src="/hero-image.png"
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 384px, 192px"
        className="object-cover"
      />
    </div>
  );
}
