import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Loader2,
  Mail,
  Quote,
  Share2,
  Tag,
  User,
} from "lucide-react";
import { motion } from "framer-motion";

const BASE_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";
const DETAILS_URL = `${BASE_URL}/research/get-one.php`;

export default function ResearchDetails() {
  const { id } = useParams();

  const [research, setResearch] = useState(null);
  const [relatedResearch, setRelatedResearch] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadResearch() {
      try {
        const res = await fetch(`${DETAILS_URL}?id=${id}`);
        const data = await res.json();

        if (data?.success && data?.data) {
          setResearch(data.data);

          const relatedRes = await fetch(
            `${BASE_URL}/research/related.php?id=${data.data.id}&category=${encodeURIComponent(
              data.data.category || ""
            )}`
          );

          const relatedData = await relatedRes.json();

          if (relatedData?.success) {
            setRelatedResearch(relatedData.data || []);
          }
        } else {
          setResearch(null);
          setRelatedResearch([]);
        }
      } catch (error) {
        console.error("Research details error:", error);
        setResearch(null);
        setRelatedResearch([]);
      } finally {
        setLoading(false);
      }
    }

    loadResearch();
  }, [id]);

  const item = research;

  const imageUrl =
    item?.image || item?.cover_image || item?.thumbnail
      ? String(item.image || item.cover_image || item.thumbnail).startsWith("http")
        ? item.image || item.cover_image || item.thumbnail
        : `${BASE_URL}/uploads/research/images/${
            item.image || item.cover_image || item.thumbnail
          }`
      : "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80";

  const pdfUrl =
    item?.document_url ||
    (item?.pdf_file ? `${BASE_URL}/uploads/research/pdfs/${item.pdf_file}` : "");

  const keywords = useMemo(() => {
    if (!item) return [];
    if (Array.isArray(item.keywords)) return item.keywords;

    return String(item.keywords || "")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean);
  }, [item]);

  const citationText = item
    ? `${item.author || "GIU Research Office"} (${
        item.year || item.published_date || "2026"
      }). ${item.title}. Gedo International University.`
    : "";

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.log("Copy citation failed:", error);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: item?.title || "GIU Research",
      text: item?.abstract || item?.description || "GIU Research Publication",
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  if (loading) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 dark:bg-[#020617]">
        <div className="rounded-[2rem] bg-white p-8 text-center shadow-xl dark:bg-slate-900">
          <Loader2 className="mx-auto animate-spin text-[#0CACEF]" size={42} />
          <p className="mt-4 font-black text-slate-700 dark:text-white">
            Loading research details...
          </p>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 px-6 pt-24 dark:bg-[#020617]">
        <div className="max-w-xl rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
          <FileText className="mx-auto text-[#0CACEF]" size={56} />

          <h1 className="mt-5 text-3xl font-black text-slate-900 dark:text-white">
            Research Not Found
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-300">
            This research paper may have been removed or the link is incorrect.
          </p>

          <Link
            to="/research"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white"
          >
            <ArrowLeft size={18} />
            Back to Research
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0">
          <img
            src={imageUrl}
            alt={item.title}
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B]/95 via-[#064E3B]/92 to-[#0CACEF]/85" />
        </div>

        <div className="absolute -left-28 top-20 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -right-28 bottom-10 h-[30rem] w-[30rem] rounded-full bg-cyan-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm font-black backdrop-blur-xl transition hover:bg-white/25"
          >
            <ArrowLeft size={18} />
            Back to Research
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_450px] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-wrap gap-3">
                <Badge>{item.category || "Academic Research"}</Badge>
                <Badge>{item.status || "Published"}</Badge>
                <Badge>ID: {item.id}</Badge>
              </div>

              <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
                {item.title}
              </h1>

              <p className="mt-6 max-w-4xl text-lg leading-8 text-white/85">
                {item.abstract || item.description || "No abstract provided."}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <HeroMeta icon={<User />} label="Author" value={item.author || "GIU Research Office"} />
                <HeroMeta icon={<GraduationCap />} label="Department" value={item.department || "GIU"} />
                <HeroMeta icon={<Calendar />} label="Published" value={item.published_date || item.year || "2026"} />
                <HeroMeta icon={<Award />} label="Citations" value={item.citations || 0} />
              </div>
            </motion.div>

            <div className="hidden lg:block">
              <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                <img
                  src={imageUrl}
                  alt={item.title}
                  className="h-[420px] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1fr_360px] lg:px-8">
        <main className="space-y-8">
          <div className="overflow-hidden rounded-[2.4rem] bg-white shadow-2xl dark:bg-slate-900">
            <img src={imageUrl} alt={item.title} className="h-[430px] w-full object-cover" />

            <div className="grid gap-4 p-6 sm:grid-cols-3">
              <PaperStat icon={<Download />} label="Downloads" value={item.downloads || 0} />
              <PaperStat icon={<Eye />} label="Views" value={item.views || 0} />
              <PaperStat icon={<Quote />} label="Citations" value={item.citations || 0} />
            </div>
          </div>

          <ContentCard title="Abstract" icon={<BookOpen />}>
            <p>{item.abstract || item.description || "No abstract provided."}</p>
          </ContentCard>

          <ContentCard title="Research Content" icon={<FileText />}>
            <p>{item.content || "No full research content provided."}</p>
          </ContentCard>

          <ContentCard title="Methodology" icon={<CheckCircle2 />}>
            <p>
              {item.methodology ||
                "Methodology information has not been provided for this research paper."}
            </p>
          </ContentCard>

          <ContentCard title="Key Findings & Results" icon={<Award />}>
            <p>
              {item.results ||
                item.findings ||
                "Key findings and results have not been provided for this research paper."}
            </p>
          </ContentCard>

          <ContentCard title="Conclusion" icon={<GraduationCap />}>
            <p>
              {item.conclusion ||
                "Conclusion has not been provided for this research paper."}
            </p>
          </ContentCard>

          <div className="rounded-[2.4rem] bg-white p-8 shadow-xl dark:bg-slate-900">
            <div className="flex items-start justify-between gap-5">
              <div>
                <div className="flex items-center gap-3 text-[#0CACEF]">
                  <Quote />
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Citation
                  </h2>
                </div>

                <p className="mt-5 rounded-2xl bg-slate-50 p-5 leading-8 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {citationText}
                </p>
              </div>

              <button
                onClick={handleCopyCitation}
                className="shrink-0 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg"
              >
                {copied ? "Copied" : <Copy size={18} />}
              </button>
            </div>
          </div>
        </main>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2.4rem] bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Publication Information
            </h3>

            <div className="mt-5 space-y-4">
              <Info icon={<User />} label="Author" value={item.author} />
              <Info icon={<GraduationCap />} label="Department" value={item.department} />
              <Info icon={<Calendar />} label="Year" value={item.year || item.published_date} />
              <Info icon={<Tag />} label="Category" value={item.category} />
              <Info icon={<FileText />} label="Status" value={item.status || "Published"} />
            </div>
          </div>

          {keywords.length > 0 && (
            <div className="rounded-[2.4rem] bg-white p-6 shadow-xl dark:bg-slate-900">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Keywords
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-[2.4rem] bg-gradient-to-br from-[#065F46] via-[#087E75] to-[#0CACEF] p-6 text-white shadow-xl">
            <h3 className="text-xl font-black">Research Actions</h3>

            <div className="mt-5 space-y-3">
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-black text-[#065F46]"
                >
                  <Download size={18} />
                  Download Paper
                </a>
              )}

              {item.external_link && (
                <a
                  href={item.external_link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-white/15 px-5 py-3 font-black backdrop-blur hover:bg-white/25"
                >
                  <ExternalLink size={18} />
                  External Link
                </a>
              )}

              {item.email && (
                <a
                  href={`mailto:${item.email}`}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-white/15 px-5 py-3 font-black backdrop-blur hover:bg-white/25"
                >
                  <Mail size={18} />
                  Contact Author
                </a>
              )}

              <button
                onClick={handleShare}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/15 px-5 py-3 font-black backdrop-blur hover:bg-white/25"
              >
                <Share2 size={18} />
                Share Research
              </button>
            </div>
          </div>

          <div className="rounded-[2.4rem] bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Related Research
            </h3>

            <div className="mt-5 space-y-4">
              {relatedResearch.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  No related research found.
                </p>
              ) : (
                relatedResearch.map((research) => {
                  const relatedImage =
                    research.image && !String(research.image).startsWith("http")
                      ? `${BASE_URL}/uploads/research/images/${research.image}`
                      : research.image;

                  return (
                    <Link
                      key={research.id}
                      to={`/research/${research.slug || research.id}`}
                      className="group block overflow-hidden rounded-2xl bg-slate-50 transition hover:bg-cyan-50 dark:bg-slate-800 dark:hover:bg-slate-700"
                    >
                      {relatedImage && (
                        <img
                          src={relatedImage}
                          alt={research.title}
                          className="h-28 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}

                      <div className="p-4">
                        <p className="font-black text-slate-900 dark:text-white">
                          {research.title}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                          {research.category || "Research"} •{" "}
                          {research.published_date || "No date"}
                        </p>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Badge({ children }) {
  return (
    <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-black backdrop-blur">
      {children}
    </span>
  );
}

function HeroMeta({ icon, label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
      <div className="text-white/90 [&_svg]:h-5 [&_svg]:w-5">{icon}</div>

      <p className="mt-3 text-xs font-black uppercase tracking-wider text-white/60">
        {label}
      </p>

      <p className="mt-1 text-sm font-black leading-5 text-white">
        {value || "Not specified"}
      </p>
    </div>
  );
}

function PaperStat({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">
      <div className="flex items-center gap-2 text-[#0CACEF] [&_svg]:h-5 [&_svg]:w-5">
        {icon}
        <span className="text-sm font-black uppercase tracking-wider text-slate-400">
          {label}
        </span>
      </div>

      <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function ContentCard({ title, icon, children }) {
  return (
    <div className="rounded-[2.4rem] bg-white p-8 shadow-xl dark:bg-slate-900">
      <div className="flex items-center gap-3 text-[#0CACEF] [&_svg]:h-6 [&_svg]:w-6">
        {icon}

        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>

      <div className="mt-5 space-y-4 whitespace-pre-line text-lg leading-9 text-slate-600 dark:text-slate-300">
        {children}
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
      <div className="text-[#0CACEF] [&_svg]:h-5 [&_svg]:w-5">{icon}</div>

      <div>
        <p className="text-xs font-black uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="mt-1 font-black text-slate-800 dark:text-white">
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );
}