import { useEffect, useRef, useState } from "react";
import { BookOpen, Building2, GraduationCap, Users } from "lucide-react";

const stats = [
  { label: "Active Students", value: 2500, suffix: "+", icon: Users },
  { label: "Academic Programs", value: 45, suffix: "+", icon: BookOpen },
  { label: "Lecturers", value: 120, suffix: "+", icon: GraduationCap },
  { label: "Faculties", value: 8, suffix: "+", icon: Building2 },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let current = 0;
    const duration = 1600;
    const stepTime = 20;
    const increment = value / (duration / stepTime);

    const timer = setInterval(() => {
      current += increment;

      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-slate-50 px-5 py-20 dark:bg-[#020617] lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-[#0EA5E9]">
            GIU In Numbers
          </p>

          <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
            Trusted Academic Growth
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
            A growing university community built on quality education,
            innovation, and student success.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#0EA5E9]/10 blur-2xl" />

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-lg transition group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <h3 className="relative mt-7 text-4xl font-black text-[#065F46] dark:text-emerald-300">
                  <Counter value={item.value} suffix={item.suffix} />
                </h3>

                <p className="relative mt-2 font-bold text-slate-600 dark:text-slate-300">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}