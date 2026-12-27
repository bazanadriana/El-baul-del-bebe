// src/sections/Catalogo.tsx
import { useState } from "react";
import { Baby, Gift, Shirt, ShoppingBag, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import Container from "../components/layout/Container";
import SectionTitle from "../components/common/SectionTitle";
import Badge from "../components/common/Badge";
import { products, type Category } from "../data/products";
import Carousel from "../components/common/Carousel";
import WhatsAppButton from "../components/WhatsAppButton";

type Filter = "todo" | Category;

const filters: { key: Filter; label: string; Icon: LucideIcon }[] = [
  { key: "todo", label: "Todo para tu bebé", Icon: Baby },
  { key: "ropa", label: "Ropa", Icon: Shirt },
  { key: "juguetes", label: "Juguetes", Icon: Gift },
  { key: "accesorios", label: "Accesorios", Icon: ShoppingBag },
];

export default function Catalogo() {
  const [filter, setFilter] = useState<Filter>("todo");
  const visible =
    filter === "todo" ? products : products.filter((p) => p.category === filter);

  const toAbs = (u?: string) => {
    if (!u) return "";
    if (/^https?:\/\//i.test(u) || u.startsWith("data:")) return u;
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "http://localhost";
      return new URL(u, origin).href;
    } catch {
      return u;
    }
  };

  return (
    <section
      id="catalogo"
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
        {/* lift content above background animations */}
        <div className="relative z-10">
          <SectionTitle
            kicker="Catálogo"
            title="Ropa, juguetes y accesorios"
            subtitle="Mira algunas de nuestras piezas favoritas. Escríbenos para conocer disponibilidad y tallas."
          />

          {/* Category filters */}
          <div
            role="group"
            aria-label="Filtrar catálogo"
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            {filters.map(({ key, label, Icon }) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={clsx(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold",
                    "ring-1 ring-inset transition-colors",
                    "focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400",
                    active
                      ? "bg-brand-700 text-white ring-brand-700"
                      : "bg-white text-brand-700 ring-brand-200 hover:bg-brand-50"
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
          <p className="sr-only" role="status">
            {visible.length === 1
              ? "1 categoría de productos"
              : `${visible.length} categorías de productos`}
          </p>

          <div className="relative">
            {/* Product grid */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((product) => {
                const imgs = (product.images ?? []).map((im) => ({
                  src: toAbs(im.src),
                  alt: im.alt ?? product.name,
                }));
                const hasImages = imgs.length > 0;

                return (
                  <article
                    key={product.id}
                    className="
                      relative rounded-3xl border border-brand-100/70 bg-white/80 p-4 shadow-lg
                      hover:shadow-[0_0_25px_rgba(14,165,233,0.3)] transition-all
                      group flex flex-col
                    "
                  >
                    {/* soft border */}
                    <div
                      className="
                        pointer-events-none absolute -inset-[2px] -z-10 rounded-3xl
                        glow-ring
                        blur-[2px] opacity-70 group-hover:opacity-100
                      "
                    />

                    {/* Cover: Carousel or emoji fallback */}
                    {hasImages ? (
                      <Carousel
                        images={imgs}
                        className="mb-3"
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-xl"
                        showDots
                        showArrows
                      />
                    ) : (
                      <div className="mb-3 grid aspect-[4/3] w-full place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-stone-100 text-5xl">
                        <span aria-hidden>{product.emoji ?? "🧸"}</span>
                      </div>
                    )}

                    {/* Body */}
                    <h3 className="text-lg font-semibold text-stone-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">
                      {product.description}
                    </p>

                    {product.badge && (
                      <div className="mt-3">
                        <Badge>{product.badge}</Badge>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <WhatsAppButton product={product.name} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
