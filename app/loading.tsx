const Loading = () => (
  <div role="status" aria-label="FitNest" className="flex min-h-screen flex-col items-center justify-center gap-8 bg-page">
    <img src="/icons/home/logo.svg" alt="" width={146} height={50} className="dark:hidden" />
    <img src="/icons/home/logo-white.svg" alt="" width={146} height={50} className="hidden dark:block" />
    <div className="h-0.5 w-36 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
      <div className="h-full w-1/2 animate-loading-line rounded-full bg-cyan" />
    </div>
  </div>
);

export default Loading;
