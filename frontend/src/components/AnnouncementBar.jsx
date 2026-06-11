import { Megaphone, X } from "lucide-react";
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
    <div className="relative z-[999] bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-4 py-3 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 pr-10 text-center">
        <Megaphone size={19} className="shrink-0" />

        <p className="text-sm font-black md:text-base">
          {settings.announcement_text}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setClosed(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 transition hover:bg-white/20"
      >
        <X size={16} />
      </button>
    </div>
  );
}