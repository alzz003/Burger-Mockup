export type Category = "burgers" | "combos" | "sides" | "drinks" | "desserts";

export type CategoryFilter = Category | "all";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  badge: string;
  image: string;
  accent: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type DeliveryType = "Delivery" | "Retiro en local";
