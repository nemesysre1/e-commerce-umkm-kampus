import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  seller: string;
  location: string;
  category: string;
  isNew?: boolean;
}

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export function ProductGrid({ products, onAddToCart, onProductClick }: ProductGridProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-medium text-primary mb-2">
              Produk Unggulan
            </h2>
            <p className="text-muted-foreground">
              Temukan produk terbaik dari UMKM kampus pilihan
            </p>
          </div>
          <div className="hidden md:flex space-x-2">
            <button className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg">
              Semua
            </button>
            <button className="px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              Makanan
            </button>
            <button className="px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              Fashion
            </button>
            <button className="px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              Kerajinan
            </button>
            <button className="px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              Digital
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Lihat Semua Produk
          </button>
        </div>
      </div>
    </section>
  );
}