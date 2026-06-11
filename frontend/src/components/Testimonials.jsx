import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Computer Science Student",
    text: "GIU has transformed my academic journey. The lecturers and environment are truly inspiring.",
  },
  {
    name: "Amina Ali",
    role: "Business Student",
    text: "The practical learning experience here is amazing. I feel ready for the real world.",
  },
  {
    name: "Mohamed Yusuf",
    role: "IT Graduate",
    text: "GIU helped me gain skills that directly helped me get a job after graduation.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white px-5 py-20 dark:bg-[#020617] lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        
        <p className="text-sm font-black uppercase tracking-[0.3em] text-[#0EA5E9]">
          Testimonials
        </p>

        <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white">
          What Our Students Say
        </h2>

        <div className="mt-12 relative">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${
                i === index ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute inset-0"
              }`}
            >
              <div className="rounded-[2rem] bg-slate-50 p-10 shadow-xl dark:bg-white/10">
                <Quote className="mx-auto text-[#0EA5E9]" size={40} />

                <p className="mt-6 text-lg font-semibold text-slate-700 dark:text-slate-300">
                  “{t.text}”
                </p>

                <div className="mt-6">
                  <h3 className="font-black text-[#065F46] dark:text-white">
                    {t.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="mt-6 flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full ${
                i === index ? "bg-[#0EA5E9]" : "bg-slate-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}