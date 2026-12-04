import { useEffect, useState } from "react";
import { Loader2, ShoppingBag } from "lucide-react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import childrenBg from "@/assets/children-bg.jpg";

type Category = "adult" | "children";

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("adult");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProducts(20);
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const tags = (product.node as any).tags as string[] | undefined;
    const title = product.node.title.toLowerCase();
    const description = product.node.description.toLowerCase();
    const productType = ((product.node as any).productType || "").toLowerCase();

    const childrenKeywords = ["children", "kids", "child", "baby", "toddler", "junior", "youth"];
    const isChildren = childrenKeywords.some(
      (kw) =>
        title.includes(kw) ||
        description.includes(kw) ||
        productType.includes(kw) ||
        (tags && tags.some((t) => t.toLowerCase().includes(kw)))
    );

    return activeCategory === "children" ? isChildren : !isChildren;
  });

  if (isLoading) {
    return (
      <section id="collection" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-accent mb-4" />
            <p className="text-muted-foreground">Loading collection...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="collection" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-destructive mb-4">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="collection"
      className="py-20 relative overflow-hidden transition-all duration-500"
    >
      {/* Children background image */}
      {activeCategory === "children" && (
        <div className="absolute inset-0">
          <img
            src={childrenBg}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
        </div>
      )}

      {/* Default gradient for adult */}
      {activeCategory === "adult" && (
        <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30" />
      )}

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-2">
            Our Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Shop The Latest
          </h2>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveCategory("adult")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === "adult"
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              Adult Wears
            </button>
            <button
              onClick={() => setActiveCategory("children")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === "children"
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              Children Wears
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="font-display text-2xl font-semibold mb-2">
              No {activeCategory === "adult" ? "Adult" : "Children"} Wears Yet
            </h3>
            <p className="text-muted-foreground max-w-md">
              We're preparing this collection. Tell us what products you'd like to add!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
