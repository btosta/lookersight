export function ScoreBadge({ score }: { score: number }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-2xl font-semibold text-navy">{score.toFixed(1)}</span>
      <span className="text-sm text-soft-gray">/ 10</span>
      <span className="ml-1.5 text-xs font-medium uppercase tracking-wide text-dusty-blue">
        LookerSight Score
      </span>
    </div>
  );
}
