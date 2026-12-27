export type Category = "ropa" | "juguetes" | "accesorios";

export type Product = {
  id: string;
  category: Category;
  name: string;
  description: string;
  emoji?: string;
  badge?: string;
  images?: { src: string; alt?: string }[];
};

// All catalog photos, resolved by Vite at build time
const photos = import.meta.glob<string>(
  "../assets/catalogo/**/*.{webp,jpg,jpeg,png}",
  { eager: true, query: "?url", import: "default" }
);

// Helper to get a photo's final URL from its path inside src/assets
const a = (p: string) => photos[`../assets/${p}`];

export const products: Product[] = [
  {
    id: "algodon-organico",
    category: "ropa",
    name: "Conjuntos de algodón orgánico",
    description:
      "Suaves, hipoalergénicos y lavables a máquina. Ideales para pieles sensibles.",
    badge: "0–12 meses",
    images: [
      { src: a("catalogo/algodon/algodon-1.webp"), alt: "Conjunto algodón orgánico 1" },
      { src: a("catalogo/algodon/algodon-2.webp"), alt: "Conjunto algodón orgánico 2" },
      { src: a("catalogo/algodon/algodon-3.jpg"), alt: "Conjunto algodón orgánico 3" },
    ],
  },

  {
    id: "carreolas",
    category: "accesorios",
    name: "Carreolas",
    description:
      "Ligeras, seguras y fáciles de maniobrar. Ideales para paseos diarios y viajes.",
    badge: "0–36 meses",
    images: [
      { src: a("catalogo/carreolas/1.webp"), alt: "Carreola 1" },
      { src: a("catalogo/carreolas/2.webp"), alt: "Carreola 2" },
      { src: a("catalogo/carreolas/3.webp"), alt: "Carreola 3" },
    ],
  },
  

  {
    id: "accesorios-de-bano", 
    category: "accesorios",
    name: "Accesorios de baño",
    description:
      "Bañeras (rígidas y plegables), cojines de soporte, orinales y asientos reductores para cada etapa.",
    badge: "Higiene",
    images: [
      { src: a("catalogo/bano/1.webp"), alt: "Bañera para bebé" },
      { src: a("catalogo/bano/2.webp"), alt: "Bañera plegable con soporte" },
      { src: a("catalogo/bano/3.jpg"), alt: "Orinales y asientos reductores" },
    ],
  },

  {
    id: "cunitas",
    category: "accesorios",
    name: "Cunitas",
    description:
      "Opciones seguras y cómodas: portátiles, de madera y con acabados no tóxicos.",
    badge: "Recién nacidos",
    images: [
      { src: a("catalogo/cunas/1.webp"), alt: "Cunita portátil 1" },
      { src: a("catalogo/cunas/2.webp"), alt: "Cunita portátil 2" },
      { src: a("catalogo/cunas/3.webp"), alt: "Cunita portátil 3" },
    ],
  },
  

  {
    id: "peluches-y-juguetes", // sin ñ/acentos para la URL
    category: "juguetes",
    name: "Peluches y Juguetes",
    description:
      "Peluches suaves, muñecas, bloques y sets de juego para acompañar cada etapa.",
    badge: "3+ meses",
    images: [
      { src: a("catalogo/peluches-juguetes/1.webp"), alt: "Muñecas y figuras" },
      { src: a("catalogo/peluches-juguetes/5.webp"), alt: "Peluches y caballito" },
      { src: a("catalogo/peluches-juguetes/4.webp"), alt: "Peluches y caballito" },
      { src: a("catalogo/peluches-juguetes/2.webp"), alt: "Peluches y caballito" },
      { src: a("catalogo/peluches-juguetes/3.webp"), alt: "Bloques y mesa de construcción" },
    ],
  },
  

  {
    id: "silla-alta",
    category: "accesorios",
    name: "Silla alta para bebé",
    description:
      "Silla para comer con bandeja desmontable, cinturón y fácil de limpiar.",
    badge: "Alimentación",
    images: [
      { src: a("catalogo/sillas/1.webp"), alt: "Silla alta para bebé - vista lateral" },
      { src: a("catalogo/sillas/2.webp"), alt: "Silla alta para bebé - bandeja y asiento" },
      { src: a("catalogo/sillas/3.webp"), alt: "Silla alta para bebé - detalle" },
    ],
  },

  {
    id: "juegos-de-cuna",
    category: "accesorios",
    name: "Juegos de cuna",
    description:
      "Sets de 5 piezas con edredón, sábanas y cojines decorativos para la habitación.",
    badge: "Cama/cuna",
    images: [
      { src: a("catalogo/juegos-cuna/1.webp"), alt: "Juego de cuna perrito" },
      { src: a("catalogo/juegos-cuna/2.webp"), alt: "Juego de cuna bosque" },
      { src: a("catalogo/juegos-cuna/3.jpg"), alt: "Juego de cuna elefante" },
    ],
  },
  
  {
    id: "andadores",
    category: "accesorios",
    name: "Andadores",
    description:
      "Andadores con charola de juego y altura ajustable para los primeros pasos.",
    badge: "6–18 meses",
    images: [
      { src: a("catalogo/andadores/1.webp"), alt: "Andador azul" },
      { src: a("catalogo/andadores/2.jpg"), alt: "Andador rosa" },
      { src: a("catalogo/andadores/3.jpg"), alt: "Detalle charola" },
    ],
  },
  
  {
    id: "montables",
    category: "juguetes",
    name: "Montables para bebé",
    description:
      "Motos, scooter y correpasillos resistentes para juego activo y seguro.",
    badge: "18–48 meses",
    images: [
      { src: a("catalogo/montables/1.webp"), alt: "Moto infantil" },
      { src: a("catalogo/montables/2.jpg"), alt: "Scooter infantil" },
      { src: a("catalogo/montables/3.jpg"), alt: "Correpasillos tipo auto" },
    ],
  },
  
  
];
