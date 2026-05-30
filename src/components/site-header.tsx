import { ShoppingBag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SiteHeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
};

export function SiteHeader({ cartCount, onCartOpen }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-lg border border-primary/50 bg-primary text-primary-foreground font-display shadow-glow">
            MB
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold uppercase">Maldo Burguers</span>
            <span className="block text-xs text-muted-foreground">Maldonado, Uruguay</span>
          </span>
        </a>

        <nav className="hidden items-center rounded-lg border border-border bg-muted/35 p-1 text-sm font-semibold text-muted-foreground md:flex">
          <a className="rounded-md px-4 py-2 transition-colors hover:bg-background hover:text-foreground" href="#menu">
            Menú
          </a>
          <a
            className="rounded-md px-4 py-2 transition-colors hover:bg-background hover:text-foreground"
            href="#sobre-nosotros"
          >
            Nosotros
          </a>
          <button
            className="rounded-md px-4 py-2 transition-colors hover:bg-background hover:text-foreground"
            type="button"
            onClick={onCartOpen}
          >
            Pedidos
          </button>
        </nav>

        <div className="hidden min-w-0 flex-1 flex-col items-end justify-center leading-tight lg:flex">
          <span className="text-xs font-extrabold uppercase text-primary">19:00 a 00:30</span>
          <span className="max-w-[260px] truncate text-xs font-semibold text-muted-foreground">
            18 de Julio y San Carlos
          </span>
        </div>

        <Button variant="outline" onClick={onCartOpen}>
          <ShoppingBag data-icon="inline-start" />
          Pedido
          <Badge variant="premium" className="ml-2">
            {cartCount}
          </Badge>
        </Button>
      </div>
    </header>
  );
}
