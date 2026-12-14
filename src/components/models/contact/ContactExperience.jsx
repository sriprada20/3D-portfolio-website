const ContactExperience = () => (
  <div className="h-full min-h-96 w-full flex items-center justify-center bg-gradient-to-br from-[#cd7c2e] to-[#8a4e1c]">
    <div className="relative w-[72%] max-w-lg">
      <div className="aspect-[16/10] rounded-xl border-[10px] border-zinc-950 bg-gradient-to-br from-indigo-500 to-violet-950 shadow-2xl">
        <div className="p-5 space-y-3">
          <div className="h-3 w-2/5 rounded-full bg-white/80" />
          <div className="h-2 w-full rounded-full bg-white/30" />
          <div className="h-2 w-4/5 rounded-full bg-white/25" />
          <div className="h-2 w-3/5 rounded-full bg-white/20" />
        </div>
      </div>
      <div className="mx-auto h-14 w-20 border-x-[14px] border-zinc-900" />
      <div className="mx-auto h-3 w-40 rounded-full bg-zinc-900" />
    </div>
  </div>
);

export default ContactExperience;