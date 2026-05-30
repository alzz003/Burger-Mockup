import type { CategoryFilter, Product } from "@/types";

export const WHATSAPP_NUMBER = "59899123321";

export const categoryLabels: Record<CategoryFilter, string> = {
  all: "Todo",
  burgers: "Burgers",
  combos: "Combos",
  sides: "Acompañar",
  drinks: "Bebidas",
  desserts: "Dulce",
};

export const products: Product[] = [
  {
    id: "doble-rambla",
    name: "Doble Rambla",
    description: "Doble smash, cheddar americano, panceta crocante, pepinillos y salsa Maldo.",
    price: 520,
    category: "burgers",
    badge: "Más pedida",
    accent: "Fuego medio",
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "clasica-centro",
    name: "Clásica Centro",
    description: "Carne sellada, cheddar, lechuga, tomate, cebolla morada y mayo de la casa.",
    price: 390,
    category: "burgers",
    badge: "Clásica",
    accent: "Salsa suave",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "brava-del-puerto",
    name: "Brava del Puerto",
    description: "Doble carne, dambo, jalapeños, cebolla crispy y mayo ahumada picante.",
    price: 560,
    category: "burgers",
    badge: "Picante",
    accent: "Alta intensidad",
    image:
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "trufa-barra",
    name: "Trufa de la Barra",
    description: "Smash doble, queso provolone, hongos dorados y mayo trufada.",
    price: 620,
    category: "burgers",
    badge: "Premium",
    accent: "Umami",
    image:
      "https://images.unsplash.com/photo-1603064752734-4c48eff53d05?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "criolla-este",
    name: "Criolla del Este",
    description: "Carne, dambo, chimichurri suave, morrón asado y cebolla a la plancha.",
    price: 490,
    category: "burgers",
    badge: "De la casa",
    accent: "Parrillera",
    image:
      "https://images.unsplash.com/photo-1610970878459-a0e464d7592b?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "veggie-lausana",
    name: "Veggie Lausana",
    description: "Medallón de garbanzos, queso, rúcula, tomate asado y alioli de limón.",
    price: 430,
    category: "burgers",
    badge: "Sin carne",
    accent: "Fresca",
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "combo-pareja",
    name: "Combo Pareja",
    description: "Dos burgers a elección, papas grandes y bebida de litro.",
    price: 1290,
    category: "combos",
    badge: "Mejor valor",
    accent: "Para compartir",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1400&q=86",
  },
  {
    id: "combo-cancha",
    name: "Combo Cancha",
    description: "Tres clásicas, dos papas cheddar y dos bebidas chicas.",
    price: 1890,
    category: "combos",
    badge: "Grupo",
    accent: "Sale rápido",
    image:
      "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "papas-cheddar",
    name: "Papas Cheddar",
    description: "Papas rústicas, cheddar fundido, panceta crocante y verdeo fresco.",
    price: 330,
    category: "sides",
    badge: "Para compartir",
    accent: "Extra cheddar",
    image:
      "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "aros-cebolla",
    name: "Aros de Cebolla",
    description: "Aros dorados, rebozado fino y dip de salsa barbacoa ahumada.",
    price: 290,
    category: "sides",
    badge: "Nuevo",
    accent: "Crunch",
    image:
      "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "nuggets-casa",
    name: "Nuggets de Casa",
    description: "Pollo marinado, rebozado crocante y salsa miel-mostaza.",
    price: 360,
    category: "sides",
    badge: "Casero",
    accent: "6 unidades",
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "limonada-menta",
    name: "Limonada Menta",
    description: "Limonada casera con menta, hielo y un toque de jengibre.",
    price: 210,
    category: "drinks",
    badge: "Casa",
    accent: "Bien fría",
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "pomelada-rosada",
    name: "Pomelada Rosada",
    description: "Pomelo, lima y almíbar suave. Fresca para cortar lo picante.",
    price: 220,
    category: "drinks",
    badge: "Fresca",
    accent: "Sin alcohol",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "refresco-litro",
    name: "Refresco 1L",
    description: "Coca, Sprite o Fanta. El sabor se confirma por WhatsApp.",
    price: 180,
    category: "drinks",
    badge: "Bebida",
    accent: "1 litro",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "brownie-sarten",
    name: "Brownie Sartén",
    description: "Brownie tibio, dulce de leche y nuez. Va ideal para cerrar.",
    price: 290,
    category: "desserts",
    badge: "Dulce",
    accent: "Tibio",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1100&q=86",
  },
  {
    id: "churros-dulce",
    name: "Churros con Dulce",
    description: "Churros chicos con azúcar, canela y dip de dulce de leche.",
    price: 260,
    category: "desserts",
    badge: "Postre",
    accent: "Para picar",
    image:
      "https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=1100&q=86",
  },
];

const getProduct = (id: string) => products.find((product) => product.id === id);

export const heroProducts = ["doble-rambla", "brava-del-puerto", "trufa-barra"]
  .map(getProduct)
  .filter((product): product is Product => Boolean(product));

export const comboProduct = getProduct("combo-pareja") ?? products[0];
