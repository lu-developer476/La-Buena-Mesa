export type MenuCategory = "Platos principales" | "Bebidas" | "Postres";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  image: string;
  price: number;
  portion: string;
  featured?: boolean;
};

export const menuCategories: Array<"Todos" | MenuCategory> = [
  "Todos",
  "Platos principales",
  "Bebidas",
  "Postres",
];

// IMPORTANTE: precios, recetas y porciones son datos de demostración.
// Deben validarse con el establecimiento antes de publicar o aceptar pedidos.
export const menuItems: MenuItem[] = [
  {
    id: "bife-parrilla",
    name: "Bife a la parrilla",
    description: "Bife grillado, papas rústicas y salsa criolla.",
    category: "Platos principales",
    image: "bife-parrilla.jpg",
    price: 23900,
    portion: "Porción individual",
    featured: true,
  },
  {
    id: "milanesa-napolitana",
    name: "Milanesa napolitana",
    description: "Milanesa de ternera, salsa de tomate, jamón, mozzarella y papas fritas.",
    category: "Platos principales",
    image: "milanesa-napolitana.jpg",
    price: 18500,
    portion: "Porción individual",
    featured: true,
  },
  {
    id: "pasta-casera",
    name: "Pasta casera",
    description: "Pasta fresca con salsa de tomate de cocción lenta y parmesano.",
    category: "Platos principales",
    image: "pasta-casera.jpg",
    price: 16900,
    portion: "Porción individual",
  },
  {
    id: "risotto-hongos",
    name: "Risotto de hongos",
    description: "Arroz cremoso, hongos salteados y queso parmesano.",
    category: "Platos principales",
    image: "risotto-hongos.jpg",
    price: 20500,
    portion: "Porción individual",
    featured: true,
  },
  {
    id: "ensalada-cesar",
    name: "Ensalada César",
    description: "Hojas frescas, pollo grillado, croutons y aderezo César.",
    category: "Platos principales",
    image: "ensalada-cesar.jpg",
    price: 14600,
    portion: "Porción individual",
  },
  {
    id: "pollo-limon",
    name: "Pollo al limón",
    description: "Pollo dorado al limón con vegetales de estación.",
    category: "Platos principales",
    image: "pollo-limon.jpg",
    price: 17800,
    portion: "Porción individual",
  },
  {
    id: "hamburguesa-gourmet",
    name: "Hamburguesa de la casa",
    description: "Medallón de carne, queso, vegetales frescos y papas.",
    category: "Platos principales",
    image: "hamburguesa-gourmet.jpg",
    price: 16500,
    portion: "Porción individual",
    featured: true,
  },
  {
    id: "tacos-carne",
    name: "Tacos de carne",
    description: "Tortillas, carne salteada, vegetales y salsa de la casa.",
    category: "Platos principales",
    image: "tacos-carne.jpg",
    price: 17200,
    portion: "3 unidades",
  },
  {
    id: "pizza-artesanal",
    name: "Pizza artesanal",
    description: "Masa artesanal, salsa de tomate y mozzarella.",
    category: "Platos principales",
    image: "pizza-artesanal.jpg",
    price: 16400,
    portion: "Pizza mediana",
  },
  {
    id: "salmon-grillado",
    name: "Salmón grillado",
    description: "Salmón a la plancha con vegetales y limón.",
    category: "Platos principales",
    image: "salmon-grillado.jpg",
    price: 27500,
    portion: "Porción individual",
  },
  {
    id: "vino-tinto",
    name: "Vino tinto",
    description: "Vino tinto de selección para acompañar la carta.",
    category: "Bebidas",
    image: "vino-tinto.jpg",
    price: 14500,
    portion: "Botella de 750 ml",
  },
  {
    id: "vino-blanco",
    name: "Vino blanco",
    description: "Vino blanco de selección, servido bien fresco.",
    category: "Bebidas",
    image: "vino-blanco.jpg",
    price: 13800,
    portion: "Botella de 750 ml",
  },
  {
    id: "cerveza-artesanal",
    name: "Cerveza artesanal",
    description: "Cerveza artesanal rubia.",
    category: "Bebidas",
    image: "cerveza-artesanal.jpg",
    price: 6900,
    portion: "Botella de 473 ml",
  },
  {
    id: "limonada",
    name: "Limonada",
    description: "Limonada fresca, preparada para servir fría.",
    category: "Bebidas",
    image: "limonada.jpg",
    price: 4900,
    portion: "Vaso de 500 ml",
  },
  {
    id: "agua-saborizada",
    name: "Agua saborizada",
    description: "Agua fresca saborizada.",
    category: "Bebidas",
    image: "agua-saborizada.jpg",
    price: 3500,
    portion: "Botella de 500 ml",
  },
  {
    id: "flan-caramelo",
    name: "Flan con caramelo",
    description: "Flan casero con caramelo.",
    category: "Postres",
    image: "flan-caramelo.jpg",
    price: 6900,
    portion: "Porción individual",
  },
  {
    id: "tiramisu",
    name: "Tiramisú",
    description: "Postre de capas suaves con café y cacao.",
    category: "Postres",
    image: "tiramisu.jpg",
    price: 7900,
    portion: "Porción individual",
    featured: true,
  },
  {
    id: "cheesecake-frutos",
    name: "Cheesecake de frutos rojos",
    description: "Cheesecake cremoso con frutos rojos.",
    category: "Postres",
    image: "cheesecake-frutos.jpg",
    price: 8200,
    portion: "Porción individual",
  },
  {
    id: "helado-artesanal",
    name: "Helado artesanal",
    description: "Helado artesanal de sabores seleccionados.",
    category: "Postres",
    image: "helado-artesanal.jpg",
    price: 6500,
    portion: "2 bochas",
  },
  {
    id: "brownie-chocolate",
    name: "Brownie de chocolate",
    description: "Brownie húmedo de chocolate.",
    category: "Postres",
    image: "brownie-chocolate.jpg",
    price: 7500,
    portion: "Porción individual",
  },
];

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
