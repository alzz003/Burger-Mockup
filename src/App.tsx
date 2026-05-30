import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";

import { AboutSection } from "@/components/about-section";
import { CartSheet } from "@/components/cart-sheet";
import { HeroSection } from "@/components/hero-section";
import { MenuSection } from "@/components/menu-section";
import { PageBackground } from "@/components/page-background";
import { SiteHeader } from "@/components/site-header";
import { categoryLabels, comboProduct, heroProducts, products } from "@/data/menu";
import { buildWhatsAppMessage, getWhatsAppUrl } from "@/lib/order";
import type { CartItem, CategoryFilter, DeliveryType, Product } from "@/types";

const HERO_ROTATION_MS = 15000;

function App() {
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [heroProductId, setHeroProductId] = useState(heroProducts[0]?.id ?? products[0].id);
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("Delivery");
  const [formError, setFormError] = useState("");

  const cartItems = useMemo(() => Object.values(cart), [cart]);
  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );
  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );
  const filteredProducts = useMemo(
    () => (category === "all" ? products : products.filter((item) => item.category === category)),
    [category],
  );
  const heroProduct = useMemo(
    () => heroProducts.find((product) => product.id === heroProductId) ?? heroProducts[0] ?? products[0],
    [heroProductId],
  );

  useEffect(() => {
    if (heroProducts.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setHeroProductId((currentId) => {
        const currentIndex = heroProducts.findIndex((product) => product.id === currentId);
        const nextIndex = currentIndex >= 0 ? currentIndex + 1 : 0;
        const nextProduct = heroProducts[nextIndex % heroProducts.length] ?? heroProducts[0];

        return nextProduct.id;
      });
    }, HERO_ROTATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const item = current[product.id];

      return {
        ...current,
        [product.id]: {
          ...product,
          quantity: item ? item.quantity + 1 : 1,
        },
      };
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, change: number) => {
    setCart((current) => {
      const item = current[id];

      if (!item) {
        return current;
      }

      const nextQuantity = item.quantity + change;

      if (nextQuantity <= 0) {
        const { [id]: _removed, ...rest } = current;
        return rest;
      }

      return {
        ...current,
        [id]: {
          ...item,
          quantity: nextQuantity,
        },
      };
    });
  };

  const clearCart = () => {
    setCart({});
  };

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const customerName = String(formData.get("customerName") || "").trim();
    const address = String(formData.get("address") || "").trim();

    if (!cartItems.length) {
      setFormError("Agregá al menos un producto al pedido.");
      return;
    }

    if (!customerName) {
      setFormError("Decinos tu nombre para enviar el pedido.");
      return;
    }

    if (deliveryType === "Delivery" && !address) {
      setFormError("Para delivery necesitamos una dirección.");
      return;
    }

    setFormError("");
    const message = buildWhatsAppMessage({
      address,
      cartItems,
      customerName,
      deliveryType,
      total,
    });

    window.location.href = getWhatsAppUrl(message);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />
      <SiteHeader cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main className="relative z-10">
        <HeroSection
          heroProduct={heroProduct}
          heroProductId={heroProductId}
          heroProducts={heroProducts}
          onAddProduct={addToCart}
          onHeroProductChange={setHeroProductId}
        />
        <MenuSection
          category={category}
          categoryLabels={categoryLabels}
          products={filteredProducts}
          onAddProduct={addToCart}
          onCategoryChange={setCategory}
        />
        <AboutSection combo={comboProduct} onAddCombo={() => addToCart(comboProduct)} />
      </main>

      <CartSheet
        cartItems={cartItems}
        deliveryType={deliveryType}
        formError={formError}
        open={cartOpen}
        total={total}
        onClear={clearCart}
        onDeliveryTypeChange={setDeliveryType}
        onOpenChange={setCartOpen}
        onQuantityChange={updateQuantity}
        onSubmit={handleCheckout}
      />
    </div>
  );
}

export default App;
