export function ReviewCTA({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-14 md:pb-16">
      <a
        href={`/go/${slug}`}
        rel="nofollow sponsored"
        target="_blank"
        className="inline-flex items-center gap-2 rounded-md border border-navy px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
      >
        {children}
      </a>
    </div>
  );
}
