import { motion } from "framer-motion";
import { ArrowRight, Clock3, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

type HeroSectionProps = {
  heroProduct: Product;
  heroProductId: string;
  heroProducts: Product[];
  onAddProduct: (product: Product) => void;
  onHeroProductChange: (productId: string) => void;
};

export function HeroSection({
  heroProduct,
  heroProductId,
  heroProducts,
  onAddProduct,
  onHeroProductChange,
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container relative z-10 grid min-h-[calc(100vh-80px)] grid-cols-1 items-center gap-8 pb-16 pt-10 lg:grid-cols-[1.02fr_.98fr] lg:pt-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <h1 className="max-w-4xl font-display text-5xl leading-[0.9] tracking-normal text-balance md:text-7xl xl:text-8xl">
              Smash en Maldonado. Pedido directo.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              Elegí tu burger y mandá el pedido listo por WhatsApp.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a href="#menu">
                Ver menú
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <Button size="lg" variant="premium" onClick={() => onAddProduct(heroProduct)}>
              <Sparkles data-icon="inline-start" />
              Sumar {heroProduct.name}
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold uppercase text-primary">Recomendadas de la casa</p>
              <span className="text-xs font-semibold text-muted-foreground">3 favoritas</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {heroProducts.map((product) => (
                <motion.button
                  key={product.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border border-border bg-card/55 p-2 text-left transition-colors hover:border-primary/60 hover:bg-card",
                    heroProductId === product.id && "border-primary/70 bg-primary/10 shadow-glow",
                  )}
                  type="button"
                  onClick={() => onHeroProductChange(product.id)}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                >
                  <img
                    src={product.image}
                    alt=""
                    className="size-12 rounded-md object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{product.name}</span>
                    <span className="block text-xs text-muted-foreground">{formatMoney(product.price)}</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Pan local", "Tostado al momento"],
              ["Salsa Maldo", "Receta de la casa"],
              ["20-30 min", "Retiro estimado"],
            ].map(([value, label]) => (
              <Card key={value} className="surface-glass rounded-lg">
                <CardContent className="p-4">
                  <p className="font-display text-2xl leading-none">{value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <HeroOrderCard product={heroProduct} onAdd={() => onAddProduct(heroProduct)} />
      </div>
    </section>
  );
}

function HeroOrderCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -8, rotateX: 1.5, rotateY: -1.5 }}
      transition={{ duration: 0.48, ease: [0.2, 0.8, 0.2, 1] }}
      className="[perspective:1200px]"
    >
      <Card className="surface-glass relative overflow-hidden rounded-lg p-2">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        <CardContent className="p-0">
          <div className="image-sheen relative overflow-hidden rounded-md">
            <img
              src={product.image}
              alt={product.name}
              className="h-[360px] w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[520px]"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <Badge variant="premium">{product.badge}</Badge>
              <Badge variant="outline" className="bg-background/75 backdrop-blur-sm">
                Smash real
              </Badge>
            </div>
          </div>

          <div className="-mt-20 px-4 pb-4">
            <Card className="relative rounded-lg border-border/80 bg-background/85 backdrop-blur-md">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="font-display text-3xl">{product.name}</CardTitle>
                    <CardDescription className="mt-2">{product.description}</CardDescription>
                  </div>
                  <p className="font-display text-3xl text-primary">{formatMoney(product.price)}</p>
                </div>
              </CardHeader>
              <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock3 aria-hidden="true" />
                  Sale en 20 a 30 min
                </div>
                <Button onClick={onAdd} className="w-full sm:w-auto">
                  Agregar {product.name}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
