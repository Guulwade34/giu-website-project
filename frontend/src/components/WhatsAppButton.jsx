import { MessageCircle } from "lucide-react";

export default function WhatsAppCTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/90 to-[#0EA5E9]/80" />

      <div className="relative mx-auto max-w-5xl text-center">
        <MessageCircle className="mx-auto text-white" size={50} />

        <h2 className="mt-6 text-4xl font-black md:text-5xl">
          Need Help or Want to Apply?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
          Chat directly with our admissions team on WhatsApp and get instant
          support for your application, programs, and questions.
        </p>

        <a
          href="https://wa.me/252613426430"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
        >
          <MessageCircle size={20} />
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}