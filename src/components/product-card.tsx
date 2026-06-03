import { motion } from "framer-motion";
import { Flame, Plus } from "lucide-react";

import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/types";

type ProductCardProps = {
  delay: number;
  product: Product;
  onAdd: () => void;
};

export function ProductCard({ delay, product, onAdd }: ProductCardProps) {
  return (
    <motion.article
      className="group h-full [perspective:1000px]"
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22 }}
      whileHover={{ y: -10, scale: 1.025, rotateX: 1.4, rotateY: -1.8 }}
      whileTap={{ scale: 0.99 }}
      transition={{
        duration: 0.56,
        delay: delay / 1000,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      <BorderRotate
        animationMode="rotate-on-hover"
        animationSpeed={2.8}
        backgroundColor="hsl(var(--card) / 0.8)"
        borderRadius={8}
        borderWidth={1}
        gradientColors={{
          primary: "hsl(var(--primary))",
          secondary: "hsl(var(--accent))",
          accent: "hsl(var(--secondary))",
        }}
        className="h-full"
      >
        <Card className="relative h-full overflow-hidden rounded-lg border-0 bg-transparent transition-colors duration-300 group-hover:shadow-glow">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="image-sheen relative overflow-hidden rounded-t-lg">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute left-3 top-3 flex gap-2">
              <Badge variant="premium">{product.badge}</Badge>
            </div>
          </div>
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <CardTitle className="font-display text-2xl leading-none">{product.name}</CardTitle>
                <CardDescription className="mt-2 flex items-center gap-2">
                  <Flame aria-hidden="true" />
                  {product.accent}
                </CardDescription>
              </div>
              <span className="rounded-md bg-primary px-2.5 py-1 text-sm font-extrabold text-primary-foreground">
                {formatMoney(product.price)}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <p className="min-h-[72px] text-sm leading-6 text-muted-foreground">{product.description}</p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" onClick={onAdd}>
              Agregar
              <Plus data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>
      </BorderRotate>
    </motion.article>
  );
}
