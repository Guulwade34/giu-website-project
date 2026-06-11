import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Briefcase,
  CalendarDays,
  GraduationCap,
  Link,
  Search,
  Star,
  UserRound,
  X,
} from "lucide-react";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Alumni() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const loadAlumni = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/alumni/list.php?status=published`);

      if (res.data?.success) {
        setAlumni(res.data.data || []);
      }
    } catch (error) {
      console.log("PUBLIC ALUMNI ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlumni();
  }, []);

  const filteredAlumni = useMemo(() => {
    return alumni.filter((item) =>
      `${item.full_name || ""} ${item.program || ""} ${item.company || ""} ${
        item.position_title || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [alumni, search]);

  const featured = filteredAlumni.filter((item) => Number(item.featured) === 1);

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#065F46] via-[#0EA5E9] to-[#032B44] px-8 py-24 text-white shadow-2xl">
          <div className="absolute inset-0 bg-[url('/giu-campus.jpeg')] bg-cover bg-center opacity-10" />

          <div className="relative z-10 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white/10 backdrop-blur">
              <GraduationCap size={52} />
            </div>

            <h1 className="mt-8 text-5xl font-black md:text-7xl">
              GIU Alumni Network
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              Discover graduate success stories, professional achievements, and
              inspiring alumni from Gedo International University.
            </p>

            <div className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-full bg-white/10 px-6 py-4 backdrop-blur">
              <Search size={22} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search alumni, program, company..."
                className="w-full bg-transparent text-lg outline-none placeholder:text-white/60"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <StatCard title="Alumni Profiles" value={alumni.length} />
          <StatCard title="Featured Alumni" value={featured.length} />
          <StatCard
            title="Programs"
            value={
              new Set(alumni.map((item) => item.program).filter(Boolean)).size
            }
          />
        </div>

        {featured.length > 0 && (
          <div className="mt-16">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-black text-[#065F46] dark:text-white">
                  Featured Alumni
                </h2>
                <p className="mt-2 font-semibold text-slate-500 dark:text-slate-300">
                  Highlighted graduate success stories.
                </p>
              </div>
            </div>

            <div className="grid gap-7 lg:grid-cols-2">
              {featured.slice(0, 2).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="group overflow-hidden rounded-[2.5rem] bg-white text-left shadow-2xl transition hover:-translate-y-2 dark:bg-white/10"
                >
                  <div className="grid md:grid-cols-[0.85fr_1.15fr]">
                    <div className="relative min-h-[320px] bg-slate-100">
                      {item.image ? (
                        <img
                          src={`${API}/uploads/alumni/${item.image}`}
                          alt={item.full_name}
                          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full min-h-[320px] items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                          <UserRound size={80} />
                        </div>
                      )}

                      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase text-slate-900">
                        <Star size={14} />
                        Featured
                      </div>
                    </div>

                    <div className="p-7">
                      <p className="text-sm font-black uppercase tracking-[0.25em] text-[#0EA5E9]">
                        Class of {item.graduation_year || "GIU"}
                      </p>

                      <h3 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">
                        {item.full_name}
                      </h3>

                      <p className="mt-3 flex items-center gap-2 font-black text-[#065F46] dark:text-emerald-300">
                        <GraduationCap size={18} />
                        {item.program || "GIU Graduate"}
                      </p>

                      <p className="mt-3 flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300">
                        <Briefcase size={18} />
                        {item.position_title || "Professional"}{" "}
                        {item.company ? `at ${item.company}` : ""}
                      </p>

                      <p className="mt-5 line-clamp-4 leading-8 text-slate-600 dark:text-slate-300">
                        {item.bio || "No alumni story available yet."}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16">
          {loading ? (
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-[420px] animate-pulse rounded-[2rem] bg-white dark:bg-white/10"
                />
              ))}
            </div>
          ) : filteredAlumni.length === 0 ? (
            <div className="rounded-[3rem] bg-white p-20 text-center shadow-2xl dark:bg-white/10">
              <GraduationCap size={70} className="mx-auto text-[#0EA5E9]" />
              <h2 className="mt-6 text-4xl font-black text-slate-900 dark:text-white">
                No Alumni Found
              </h2>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
              {filteredAlumni.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="group overflow-hidden rounded-[2rem] bg-white text-left shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-white/10"
                >
                  <div className="relative h-72 overflow-hidden bg-slate-100">
                    {item.image ? (
                      <img
                        src={`${API}/uploads/alumni/${item.image}`}
                        alt={item.full_name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                        <UserRound size={70} />
                      </div>
                    )}

                    <div className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-1 text-xs font-black uppercase text-white backdrop-blur">
                      {item.graduation_year || "Alumni"}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="line-clamp-2 text-2xl font-black text-slate-900 dark:text-white">
                      {item.full_name}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 font-bold text-[#0EA5E9]">
                      <GraduationCap size={17} />
                      {item.program || "GIU Graduate"}
                    </p>

                    <p className="mt-3 flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300">
                      <Briefcase size={17} />
                      {item.position_title || "Professional"}
                    </p>

                    <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                      {item.bio || "No alumni story available yet."}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2.5rem] bg-white shadow-2xl dark:bg-[#0F172A]">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 z-20 rounded-full bg-white p-3 shadow-xl dark:bg-white/10 dark:text-white"
            >
              <X size={22} />
            </button>

            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="min-h-[520px] bg-slate-100 dark:bg-white/10">
                {selected.image ? (
                  <img
                    src={`${API}/uploads/alumni/${selected.image}`}
                    alt={selected.full_name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[520px] items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                    <UserRound size={90} />
                  </div>
                )}
              </div>

              <div className="p-8 md:p-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46] dark:bg-emerald-400/10 dark:text-emerald-300">
                  <CalendarDays size={16} />
                  Class of {selected.graduation_year || "GIU"}
                </div>

                <h2 className="mt-6 text-5xl font-black text-slate-950 dark:text-white">
                  {selected.full_name}
                </h2>

                <p className="mt-4 flex items-center gap-2 text-xl font-black text-[#0EA5E9]">
                  <GraduationCap size={22} />
                  {selected.program || "GIU Graduate"}
                </p>

                <p className="mt-4 flex items-center gap-2 text-lg font-semibold text-slate-600 dark:text-slate-300">
                  <Briefcase size={20} />
                  {selected.position_title || "Professional"}{" "}
                  {selected.company ? `at ${selected.company}` : ""}
                </p>

                <p className="mt-8 whitespace-pre-line text-lg leading-9 text-slate-600 dark:text-slate-300">
                  {selected.bio || "No alumni story available yet."}
                </p>

                {selected.linkedin_url && (
                  <a
                    href={selected.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#0A66C2] px-7 py-4 font-black text-white shadow-xl"
                  >
                    <Link size={18} />
                    LinkedIn Profile
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-xl dark:bg-white/10">
      <h3 className="text-5xl font-black text-[#0EA5E9]">{value}</h3>
      <p className="mt-2 text-lg font-black text-slate-700 dark:text-white">
        {title}
      </p>
    </div>
  );
}