import { HeartHandshake, MapPin, Plus, ReceiptText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/types";

type AboutSectionProps = {
  combo: Product;
  onAddCombo: () => void;
};

const aboutHighlights = [
  {
    icon: MapPin,
    title: "Centro",
    text: "Delivery corto y retiro rápido",
  },
  {
    icon: HeartHandshake,
    title: "Equipo real",
    text: "Atendemos por WhatsApp",
  },
  {
    icon: ReceiptText,
    title: "Pedido limpio",
    text: "Detalle y total sin repetir",
  },
];

export function AboutSection({ combo, onAddCombo }: AboutSectionProps) {
  return (
    <section className="relative pb-24" id="sobre-nosotros">
      <div className="container relative">
        <Card className="surface-glass overflow-hidden rounded-lg">
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
              <div className="flex flex-col gap-4">
                <Badge variant="premium" className="w-fit">
                  Sobre nosotros
                </Badge>
                <h2 className="font-display text-4xl leading-none md:text-6xl">
                  Una cocina chica con obsesión por el punto justo.
                </h2>
                <p className="max-w-xl text-muted-foreground">
                  Maldo Burguers es ese local de noche que te salva cuando salís tarde,
                  volvés de la rambla o juntás gente en casa. No queremos sonar a cadena:
                  queremos que el pedido llegue claro, caliente y con nombre propio.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {aboutHighlights.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex flex-col gap-3 rounded-lg border border-border bg-background/45 p-4">
                    <div className="grid size-10 place-items-center rounded-md bg-primary/10 text-primary">
                      <Icon aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">{title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[430px] overflow-hidden border-t border-border lg:border-l lg:border-t-0">
              <img
                src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1400&q=86"
                alt="Mesa con hamburguesas y papas"
                className="absolute inset-0 h-full w-full object-cover"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-background/10 via-background/20 to-background/90" />
              <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-border bg-background/85 p-4 shadow-premium backdrop-blur-md">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Para pedir sin pensar tanto</p>
                    <p className="text-2xl font-bold">
                      {combo.name} · {formatMoney(combo.price)}
                    </p>
                  </div>
                  <Button onClick={onAddCombo}>
                    Agregar combo
                    <Plus data-icon="inline-end" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
