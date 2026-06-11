import { Megaphone, Sparkles, X } from "lucide-react";
import { useState } from "react";

export default function AnnouncementBar({ settings }) {
  const [closed, setClosed] = useState(false);

  if (
    closed ||
    Number(settings?.announcement_enabled) !== 1 ||
    !settings?.announcement_text
  ) {
    return null;
  }

  return (
    <div className="relative z-[999] overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#052E2B] via-[#065F46] to-[#0CACEF] text-white shadow-2xl">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-24 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-cyan-300 blur-3xl" />
        <div className="absolute right-20 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full bg-emerald-300 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur md:flex">
            <Megaphone size={20} />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center">
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-cyan-100 backdrop-blur">
              <Sparkles size={13} />
              GIU Notice
            </span>

            <p className="line-clamp-2 text-sm font-extrabold leading-6 text-white md:line-clamp-1 md:text-base">
              {settings.announcement_text}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setClosed(true)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:scale-105 hover:bg-white hover:text-[#065F46]"
          aria-label="Close announcement"
        >
          <X size={17} />
        </button>
      </div>
    </div>
  );
}