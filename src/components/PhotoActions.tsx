// src/components/PhotoActions.tsx
import { MessageCircle } from "lucide-react";

type Props = {
  caption?: string;
  /** WhatsApp phone, e.g. "524432189261" */
  whatsappNumber?: string;
};

/** Opens WhatsApp with a ready-written question about the product */
export default function PhotoActions({
  caption,
  whatsappNumber = "524432189261",
}: Props) {
  const phone = whatsappNumber.replace(/\D+/g, "");
  const message = `¡Hola! Tengo algunas preguntas sobre el producto${
    caption ? ` "${caption}"` : ""
  }.`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="
        relative mt-4 rounded-2xl border
        px-4 py-3
        bg-gradient-to-br from-white via-white to-brand-50
        ring-1 ring-brand-200
        shadow-[0_10px_25px_-10px_rgba(59,130,246,0.35)]
        before:absolute before:inset-0 before:-z-10 before:rounded-2xl
        before:bg-[radial-gradient(120px_120px_at_10%_10%,rgba(59,130,246,.25),transparent_60%),radial-gradient(150px_150px_at_90%_20%,rgba(14,165,233,.20),transparent_60%)]
        after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl
        after:ring-1 after:ring-inset after:ring-white/60
      "
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600/10">
          <MessageCircle className="h-4 w-4 text-brand-700" />
        </span>
        <p className="text-sm font-semibold text-stone-800">
          ¿Te interesa?
        </p>
      </div>

      {caption && (
        <p className="mb-3 text-sm text-stone-700">
          <span className="font-medium">Producto:</span> {caption}
        </p>
      )}

      <a
        href={url}
        className="
          relative inline-flex items-center justify-center gap-2
          rounded-xl border px-3 py-2 text-sm font-semibold
          text-stone-800 bg-white hover:bg-brand-50
          ring-1 ring-brand-300 hover:ring-brand-400
          transition
          shadow-[inset_0_0_0_1px_rgba(59,130,246,0.25),0_8px_20px_-12px_rgba(14,165,233,0.5)]
          before:absolute before:inset-[-1px] before:rounded-[12px]
          before:bg-[conic-gradient(from_180deg_at_50%_50%,rgba(59,130,246,0.35),rgba(14,165,233,0.35),rgba(59,130,246,0.35))]
          before:opacity-0 hover:before:opacity-100 before:transition-opacity
        "
      >
        Preguntar por WhatsApp
      </a>
    </div>
  );
}
