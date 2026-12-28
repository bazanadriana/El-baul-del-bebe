// src/sections/Contacto.tsx
import Container from "../components/layout/Container";
import SectionTitle from "../components/common/SectionTitle";
import { Star } from "lucide-react";
import { pillAqua } from "../styles/cta";
import { FaWhatsapp, FaFacebook, FaInstagram, FaEnvelope } from "react-icons/fa6";

// Opens the "write a review" window on the store's Google profile
const GOOGLE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJi0HJ7jZVLIQR11gEJxJiErw";

type Tile = {
  title: string;
  href?: string;
  kind: "whatsapp" | "facebook" | "instagram" | "email";
};

const tiles: Tile[] = [
  {
    title: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61577331974588",
    kind: "facebook",
  },
  { title: "WhatsApp", href: "https://wa.me/524432189261", kind: "whatsapp" },
  // Hidden until it has a link: add the profile URL to href to show it
  { title: "Instagram", href: undefined, kind: "instagram" },
  { title: "Correo", href: "mailto:maryang050422@outlook.com", kind: "email" },
];

function tileBg(kind: Tile["kind"]) {
  return kind === "facebook"
    ? "bg-[linear-gradient(135deg,#2EA0FF_0%,#1877F2_100%)]"
    : kind === "instagram"
    ? "bg-[linear-gradient(135deg,#FFDC80_0%,#FCAF45_18%,#F56040_36%,#D62976_54%,#962FBF_72%,#4F5BD5_100%)]"
    : kind === "whatsapp"
    ? "bg-[linear-gradient(135deg,#7BFF7D_0%,#25D366_58%,#0E9F61_100%)]"
    : "bg-[linear-gradient(135deg,#62D4FF_0%,#1E90FF_55%,#0B6BFF_100%)]";
}

function TileIcon({ kind }: { kind: Tile["kind"] }) {
  const iconSize = "h-7 w-7 sm:h-8 sm:w-8";

  if (kind === "facebook")
    return <FaFacebook className={`${iconSize} text-white`} />;
  if (kind === "instagram")
    return <FaInstagram className={`${iconSize} text-white`} />;
  if (kind === "whatsapp")
    return <FaWhatsapp className={`${iconSize} text-white`} />;

  return <FaEnvelope className={`${iconSize} text-white`} />;
}

function TileLink({ t, href }: { t: Tile; href: string }) {
  const base =
    "relative grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-2xl transition-all duration-300 shadow-lg hover:scale-110";

  const glossy =
    "pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0)_35%)]";

  const Inner = (
    <div className={`${tileBg(t.kind)} ${base} ring-1 ring-white/20 hover:ring-brand-200`}>
      <span className={glossy} />
      <TileIcon kind={t.kind} />
    </div>
  );

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group relative grid w-20 place-items-center gap-2"
    >
      {Inner}
      <span className="text-sm font-semibold text-stone-700 group-hover:text-brand-700">
        {t.title}
      </span>
    </a>
  );
}

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="
        relative py-16 sm:py-20 scroll-mt-14 md:scroll-mt-16
        bg-gradient-to-b from-white via-white to-brand-50 overflow-hidden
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
        <div className="relative z-10">
          <SectionTitle
            kicker="Contáctanos"
            title="¿Hablamos?"
            subtitle="Escríbenos para cotizaciones, tallas, colores o cualquier duda. ¡Estamos para ayudarte!"
            centered
          />

          <div className="relative mx-auto mt-8 max-w-3xl">
            {/* ALWAYS horizontal on all devices; tiles without a link are hidden */}
            <div className="flex items-center justify-center gap-8 sm:gap-16">
              {tiles.map((t) =>
                t.href ? <TileLink key={t.title} t={t} href={t.href} /> : null
              )}
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="mb-3 text-stone-600">¿Ya nos compraste? Tu opinión sincera nos ayuda mucho.</p>
            <a
              className={pillAqua}
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star className="mr-2 h-4 w-4" aria-hidden />
              Déjanos tu reseña en Google
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
