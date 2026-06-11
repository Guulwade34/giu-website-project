import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function HomeVideoIntro() {
  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#022c43] to-[#0EA5E9] text-white">
      <video
        autoPlay
        muted
        loop
        playsInline
        controls
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      >
        <source src="/videos/campus-video.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-7xl items-center px-5">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-black">
            GIU Campus Video Section
          </h2>

          <p className="mt-5 text-lg text-white/80">
            If the video file is correct, it will play behind this text.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/admissions"
              className="rounded-full bg-white px-7 py-4 font-black text-[#065F46]"
            >
              Apply Now <ArrowRight className="inline" size={18} />
            </Link>

            <a
             href="/videos/campus-video.mp4"
              target="_blank"
              className="rounded-full border border-white/30 px-7 py-4 font-black text-white"
            >
              <PlayCircle className="inline" size={20} /> Open Video
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}