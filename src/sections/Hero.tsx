// src/sections/Hero.tsx
import { useEffect, useRef, useState } from "react";
import Container from "../components/layout/Container";
import { pillAqua } from "../styles/cta";
import { Star, Book, Phone } from "lucide-react";

import hero1 from "../assets/hero-1.webp";
import hero11 from "../assets/hero-11.webp";
import hero111 from "../assets/hero-111.webp";
import hero1111 from "../assets/hero-1111.webp";
import hero2 from "../assets/hero-2.webp";
import hero3 from "../assets/hero-3.webp";
import hero4 from "../assets/hero-4.webp";
import hero5 from "../assets/hero-5.webp";
import hero6 from "../assets/hero-6.webp";

type Slide = { src?: string; alt: string; caption?: string; bg?: string };

const slides: Slide[] = [
  {
    src: hero1,
    alt: "Conjuntos para bebé colgados en la tienda",
    caption: "Conjuntos para bebé",
  },
  {
    src: hero11,
    alt: "Suéteres y conjuntos para niña",
    caption: "Suéteres y conjuntos para niña",
  },
  {
    src: hero111,
    alt: "Chamarras y camisas abrigadoras",
    caption: "Chamarras para el frío",
  },
  {
    src: hero1111,
    alt: "Sudaderas, playeras y pantalones para niño",
    caption: "Sudaderas y playeras para niño",
  },
  {
    src: hero5,
    alt: "Vestidos y trajes de fiesta",
    caption: "Vestidos y trajes para ocasiones especiales",
  },
  {
    src: hero2,
    alt: "Batas de baño, mamelucos y artículos para bebé",
    caption: "Mamelucos y batas de baño",
  },
  {
    src: hero6,
    alt: "Vajilla de silicón, baberos y procesador de alimentos",
    caption: "Todo para la hora de comer",
  },
  {
    src: hero3,
    alt: "Procesador de alimentos para bebé con vasos y recipientes",
    caption: "Papillas hechas en casa",
  },
  {
    src: hero4,
    alt: "Monitor para bebé con cámara y pantalla",
    caption: "Monitores para bebé",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollToIndex = (i: number) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const total = slides.length;
    const next = (i + total) % total;
    const x = next * vp.clientWidth;
    vp.scrollTo({ left: x, behavior: "smooth" });
    setIndex(next);
  };

  const onScroll = () => {
    const vp = viewportRef.current;
    if (!vp) return;
    const w = vp.clientWidth || 1;
    const next = Math.round(vp.scrollLeft / w);
    if (next !== index) setIndex(next);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      scrollToIndex(index + 1);
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const pause = () => setPaused(true);
    const resume = () => setPaused(false);
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    return () => {
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
    };
  }, []);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        setPaused((p) => (!visible ? true : p && false));
      },
      { root: null, threshold: 0.2 }
    );
    io.observe(vp);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="inicio"
      aria-label="Destacados"
      className="
        relative overflow-hidden scroll-mt-14 md:scroll-mt-16
        bg-gradient-to-b from-white via-white to-brand-50
      "
    >
      {/* soft glow */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0 z-0
          [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)]
          before:absolute before:inset-[-20%]
          before:bg-[conic-gradient(from_0deg,rgba(59,130,246,0.12),rgba(14,165,233,0.12),rgba(16,185,129,0.10),rgba(59,130,246,0.12))]
          before:blur-3xl before:content-['']
        "
      />

      <Container>
        {/* content above the glow */}
        <div className="relative z-10 grid items-center gap-10 pt-8 pb-16 md:grid-cols-2 md:pt-14 md:pb-24">
          {/* Left column */}
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-stone-900/90 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_2px_rgba(59,130,246,0.6)]" />
              Hecho con amor para tu bebé
            </p>

            <h1 className="font-logo text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-5xl">
              Todo para los primeros años
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-sky-600 to-emerald-600">
                El baúl del bebé
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-stone-600">
              Ropita cómoda, juguetes seguros y accesorios prácticos. Calidad
              que abraza, diseños que encantan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#catalogo" className={pillAqua}>
                <Book className="mr-2 h-4 w-4" />
                Ver catálogo
              </a>
              <a href="#contacto" className={pillAqua}>
                <Phone className="mr-2 h-4 w-4" />
                Contáctanos
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 text-stone-600">
              <Star className="h-5 w-5 text-brand-700" />
              <p className="text-sm">
                Marcas responsables • Telas suaves • Juguetes lindos
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-ink-900/70">
              <span className="inline-flex items-center rounded-full bg-white px-2 py-1 ring-1 ring-black/5">
                ⭐⭐⭐⭐⭐ 4.9/5 clientes felices
              </span>
            </div>
          </div>

          {/* Right column — Carousel with soft border */}
          <div ref={carouselRef} className="relative">
            {/* animated conic border */}
            <div
              className="
                pointer-events-none absolute -inset-[2px] -z-10 rounded-3xl
                glow-ring
                blur-[2px]
              "
            />

            <div
              ref={viewportRef}
              onScroll={onScroll}
              className="
                relative w-full overflow-x-auto overflow-y-hidden rounded-2xl
                ring-1 ring-brand-200/70 shadow-[0_15px_40px_-20px_rgba(14,165,233,0.45)]
                snap-x snap-mandatory bg-white
                [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              "
              aria-roledescription="carousel"
            >
              <div className="flex w-full">
                {slides.map((s, i) => (
                  <figure
                    key={i}
                    className="
                      relative min-w-full snap-start
                      h-72 md:h-96 overflow-hidden
                      bg-gradient-to-br from-brand-50 via-sky-50 to-emerald-50
                    "
                    aria-label={`${i + 1} de ${slides.length}`}
                  >
                    {s.src ? (
                      <img
                        src={s.src}
                        alt={s.alt}
                        className="absolute inset-0 h-full w-full object-cover"
                        draggable={false}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 h-full w-full bg-gradient-to-br ${
                          s.bg ??
                          "from-brand-300 via-brand-500 to-emerald-400"
                        }`}
                      />
                    )}

                    {s.caption && (
                      <figcaption className="absolute bottom-3 left-3 rounded-lg bg-black/40 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
                        {s.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>

            {/* Prev / Next: outside the scrolling viewport so they stay in place */}
            <button
              aria-label="Anterior"
              onClick={() => scrollToIndex(index - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              ‹
            </button>
            <button
              aria-label="Siguiente"
              onClick={() => scrollToIndex(index + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              ›
            </button>

            {/* Dots */}
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-2">
              {slides.map((_, i) => (
                <span
                  key={i}
                  role="button"
                  aria-label={`Ir a la diapositiva ${i + 1}`}
                  onClick={() => scrollToIndex(i)}
                  className={`pointer-events-auto h-2 w-2 rounded-full transition
                    ${
                      index === i
                        ? "bg-violet-600"
                        : "bg-white/70 ring-1 ring-black/10"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
