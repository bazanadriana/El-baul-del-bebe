import { FaWhatsapp } from "react-icons/fa6";

const STORE_PHONE = "524432189261";

/** Opens WhatsApp with a ready-written question about the product */
export default function WhatsAppButton({ product }: { product: string }) {
  const message = `¡Hola! Tengo algunas preguntas sobre el producto "${product}".`;

  return (
    <a
      href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(message)}`}
      aria-label={`Preguntar por WhatsApp: ${product}`}
      className="
        inline-flex w-full items-center justify-center gap-2 rounded-full
        bg-emerald-700 px-5 py-3 text-sm font-bold text-white
        transition-colors hover:bg-emerald-800
        focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-600/40
      "
    >
      <FaWhatsapp className="h-5 w-5" aria-hidden />
      Preguntar por WhatsApp
    </a>
  );
}
