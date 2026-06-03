import type { FormEvent } from "react";
import { Beef, Bike, Check, ChevronDown, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { formatMoney } from "@/lib/format";
import type { CartItem, DeliveryType } from "@/types";

type CartSheetProps = {
  cartItems: CartItem[];
  deliveryType: DeliveryType;
  formError: string;
  open: boolean;
  total: number;
  onClear: () => void;
  onDeliveryTypeChange: (value: DeliveryType) => void;
  onOpenChange: (open: boolean) => void;
  onQuantityChange: (id: string, change: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function CartSheet({
  cartItems,
  deliveryType,
  formError,
  open,
  total,
  onClear,
  onDeliveryTypeChange,
  onOpenChange,
  onQuantityChange,
  onSubmit,
}: CartSheetProps) {
  return (
    <Sheet modal={false} open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="top-20 flex h-[calc(100vh-5rem)] flex-col overflow-hidden border-border bg-background/95 p-0 sm:max-w-xl"
        showOverlay={false}
        side="right"
      >
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="font-display text-4xl">Tu pedido</SheetTitle>
          <SheetDescription>
            Revisá cantidades, completá los datos y mandalo directo por WhatsApp.
          </SheetDescription>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 pb-6">
          <CartItems
            items={cartItems}
            onQuantityChange={onQuantityChange}
          />

          <form className="flex flex-col gap-5" id="pedido" onSubmit={onSubmit}>
            <OrderDetailsForm
              deliveryType={deliveryType}
              onDeliveryTypeChange={onDeliveryTypeChange}
            />

            <SheetFooter className="sticky bottom-0 -mx-6 border-t border-border bg-background/95 p-6 backdrop-blur-md">
              <div className="w-full">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total a pagar</p>
                    <p className="font-display text-4xl text-primary">{formatMoney(total)}</p>
                  </div>
                  {cartItems.length ? (
                    <Button type="button" variant="ghost" onClick={onClear}>
                      Vaciar
                    </Button>
                  ) : null}
                </div>
                <Separator className="mb-4" />
                {formError ? (
                  <p className="mb-3 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground">
                    {formError}
                  </p>
                ) : null}
                <Button type="submit" size="lg" className="w-full">
                  <Check data-icon="inline-start" />
                  Enviar pedido por WhatsApp
                </Button>
                <button
                  type="button"
                  className="mt-3 flex w-full items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => onOpenChange(false)}
                >
                  Seguir mirando
                  <ChevronDown aria-hidden="true" />
                </button>
              </div>
            </SheetFooter>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function CartItems({
  items,
  onQuantityChange,
}: {
  items: CartItem[];
  onQuantityChange: (id: string, change: number) => void;
}) {
  if (!items.length) {
    return (
      <Card className="rounded-lg border-dashed bg-card/50">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="grid size-12 place-items-center rounded-lg bg-muted text-muted-foreground">
            <ShoppingBag aria-hidden="true" />
          </div>
          <div>
            <p className="font-bold">Todavía no agregaste productos.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Elegí una burger del menú y aparece acá.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <Card key={item.id} className="rounded-lg bg-card/75">
          <CardContent className="grid grid-cols-[72px_1fr] gap-3 p-3">
            <img
              src={item.image}
              alt={item.name}
              className="size-[72px] rounded-md object-cover"
              decoding="async"
            />
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-bold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity} x {formatMoney(item.price)}
                  </p>
                </div>
                <p className="font-bold">{formatMoney(item.price * item.quantity)}</p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    onClick={() => onQuantityChange(item.id, -1)}
                    aria-label={`Quitar ${item.name}`}
                  >
                    <Minus aria-hidden="true" />
                  </Button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    onClick={() => onQuantityChange(item.id, 1)}
                    aria-label={`Agregar ${item.name}`}
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  onClick={() => onQuantityChange(item.id, -item.quantity)}
                  aria-label={`Eliminar ${item.name}`}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function OrderDetailsForm({
  deliveryType,
  onDeliveryTypeChange,
}: {
  deliveryType: DeliveryType;
  onDeliveryTypeChange: (value: DeliveryType) => void;
}) {
  return (
    <Card className="rounded-lg bg-card/70">
      <CardHeader>
        <CardTitle className="text-xl">Datos para coordinar</CardTitle>
        <CardDescription>Solo lo mínimo para confirmar el pedido.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="customerName">Nombre</Label>
          <Input id="customerName" name="customerName" autoComplete="name" placeholder="Ej: Lucas" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="address">Dirección</Label>
          <Input
            id="address"
            name="address"
            autoComplete="street-address"
            placeholder="Calle, número, barrio"
            disabled={deliveryType === "Retiro en local"}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Entrega</Label>
          <ToggleGroup
            type="single"
            value={deliveryType}
            onValueChange={(value) => value && onDeliveryTypeChange(value as DeliveryType)}
            className="grid grid-cols-2"
          >
            <ToggleGroupItem value="Delivery" variant="outline">
              <Bike data-icon="inline-start" />
              Delivery
            </ToggleGroupItem>
            <ToggleGroupItem value="Retiro en local" variant="outline">
              <Beef data-icon="inline-start" />
              Retiro
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </CardContent>
    </Card>
  );
}
