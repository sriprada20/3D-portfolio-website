const HeroExperience = () => (
  <div className="relative h-full w-full flex items-center justify-center overflow-hidden rounded-3xl">
    <div className="absolute inset-8 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/70 via-zinc-950 to-black shadow-2xl" />
    <div className="relative w-[70%] max-w-md -rotate-1">
      <div className="h-44 rounded-xl border border-white/10 bg-zinc-950 p-3 shadow-2xl">
        <div className="h-full rounded-lg border border-indigo-400/20 bg-gradient-to-br from-indigo-500/40 to-violet-950">
          <div className="flex gap-2 p-3">
            <span className="size-2 rounded-full bg-red-400" />
            <span className="size-2 rounded-full bg-yellow-400" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <div className="px-6 pt-5 space-y-3">
            <div className="h-2 w-3/5 rounded-full bg-white/70" />
            <div className="h-2 w-full rounded-full bg-indigo-200/50" />
            <div className="h-2 w-4/5 rounded-full bg-indigo-200/40" />
          </div>
        </div>
      </div>
      <div className="mx-auto h-12 w-16 border-x-8 border-zinc-800" />
      <div className="mx-auto h-3 w-36 rounded-full bg-zinc-800" />
    </div>
  </div>
);

export default HeroExperience;