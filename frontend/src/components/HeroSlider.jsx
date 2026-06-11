import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HeroSlider() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${API}/home-sliders/list.php`)
      .then((res) => res.json())
      .then((data) => {
        console.log("SLIDERS DATA:", data);

        if (data.success && Array.isArray(data.data)) {
          const activeSlides = data.data.filter(
            (s) => String(s.status).trim().toLowerCase() === "active"
          );

          setSlides(activeSlides);
        }
      })
      .catch((err) => console.log("SLIDER LOAD ERROR:", err));
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides]);

  if (!slides.length) {
    return null;
  }

  const slide = slides[current];

  return (
    <section className="relative h-[62vh] overflow-hidden bg-black sm:h-[72vh] lg:h-[68vh]">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {slide.video ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover brightness-[0.9]"
            >
              <source src={`${API}/uploads/sliders/${slide.video}`} />
            </video>
          ) : slide.image ? (
            <img
              src={`${API}/uploads/sliders/${slide.image}`}
              alt={slide.title}
              className="h-full w-full bg-black object-cover brightness-[0.9] lg:object-[center_35%]"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#065F46] to-[#0EA5E9]" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />

          <div className="absolute bottom-8 left-0 right-0 z-10 mx-auto max-w-7xl px-5 sm:bottom-12 lg:px-8">
            <h2 className="max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">
              {slide.title}
            </h2>

            <p className="mt-4 max-w-2xl text-base font-medium text-white/90 md:text-lg">
              {slide.subtitle}
            </p>

            {slide.button_text && (
              <Link
                to={slide.button_link || "/"}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
              >
                {slide.button_text}
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 && (
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 rounded-full transition-all ${
                current === index ? "w-10 bg-white" : "w-3 bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}