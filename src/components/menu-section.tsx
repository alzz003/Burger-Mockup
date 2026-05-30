import { ProductCard } from "@/components/product-card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { CategoryFilter, Product } from "@/types";

type MenuSectionProps = {
  category: CategoryFilter;
  categoryLabels: Record<CategoryFilter, string>;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onCategoryChange: (category: CategoryFilter) => void;
};

export function MenuSection({
  category,
  categoryLabels,
  products,
  onAddProduct,
  onCategoryChange,
}: MenuSectionProps) {
  return (
    <section className="relative pb-24" id="menu">
      <div className="container relative">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-3xl flex-col gap-3">
            <h2 className="font-display text-4xl leading-none md:text-6xl">
              Elegí por antojo, no por PDF.
            </h2>
            <p className="text-muted-foreground">Filtrá, agregá y mandá el pedido armado.</p>
          </div>

          <ToggleGroup
            type="single"
            value={category}
            onValueChange={(value) => value && onCategoryChange(value as CategoryFilter)}
            className="w-full flex-wrap justify-start rounded-lg border border-border bg-muted/45 p-1 backdrop-blur sm:flex-nowrap lg:w-auto lg:min-w-[620px] lg:justify-between"
          >
            {Object.entries(categoryLabels).map(([value, label]) => (
              <ToggleGroupItem
                key={value}
                value={value}
                size="sm"
                variant="ghost"
                className="min-w-fit flex-1 px-4 lg:px-5"
              >
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div key={category} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              delay={index * 45}
              onAdd={() => onAddProduct(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
