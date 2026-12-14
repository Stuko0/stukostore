export interface Product {
  name: string;
  category: string;
  description: string;
  href: string;
  repo?: string;
  price?: string;
  status: "Disponible" | "En desarrollo" | "Open source";
}

/** Software catalog for the store.stuko.dev portal. */
export const PRODUCTS: Product[] = [
  {
    name: "Tienda Express",
    category: "Ventas e-commerce",
    description:
      "Catálogo, inventario por sucursal, pedidos, pagos con QR/transferencia y panel de administración para tiendas físicas.",
    href: "/stukostore/",
    repo: "https://github.com/Stuko0/stukostore",
    price: "Desde Bs. 90 / mes",
    status: "Disponible",
  },
  {
    name: "Gestor de Clínicas",
    category: "Gestión sanitaria",
    description:
      "System for appointments, patient records, invoicing and multi-tenant clinic operations (Go + Postgres RLS + Flutter).",
    href: "https://github.com/Stuko0/Clinic-Management",
    repo: "https://github.com/Stuko0/Clinic-Management",
    status: "En desarrollo",
  },
  {
    name: "Bar Path",
    category: "Gimnasios y membresías",
    description:
      "Web pública y panel multi-gimnasio para memberships, check-in QR y operación de estudios de entrenamiento.",
    href: "https://barpath.stuko.dev",
    status: "Disponible",
  },
  {
    name: "Alice Agent",
    category: "Asistente de IA local",
    description:
      "Agente personal con memoria, skills, terminal, browser y canales de mensajería; corre en tu máquina.",
    href: "https://alice-agent.stuko.dev",
    repo: "https://github.com/Stuko0/alice-agent",
    price: "Open source",
    status: "Open source",
  },
];
