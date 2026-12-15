/** Same size as the gym cards, so the page does not jump. */
const GymListSkeleton = () => (
  <div className="grid gap-5 lg:grid-cols-2" aria-hidden>
    {Array.from({ length: 6 }, (_, index) => (
      <div key={index} className="h-45 animate-pulse rounded-3xl bg-black/[0.04] dark:bg-white/5" />
    ))}
  </div>
);

export default GymListSkeleton;
