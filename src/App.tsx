import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProductGrid } from "./components/ProductGrid";
import { ShoppingCart } from "./components/ShoppingCart";
import { LoginModal } from "./components/LoginModal";
import { Footer } from "./components/Footer";
import { toast } from "sonner@2.0.3";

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

interface CartItem extends Product {
  quantity: number;
}

// Mock product data
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Nasi Gudeg Khas Yogyakarta - Porsi Jumbo",
    price: 25000,
    originalPrice: 30000,
    rating: 4.8,
    reviewCount: 127,
    image: "https://images.unsplash.com/photo-1758432370137-bda5e8a097b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwZm9vZHxlbnwxfHx8fDE3NTg3Njc5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Warung Mbak Sari",
    location: "UGM",
    category: "Makanan",
    isNew: true
  },
  {
    id: "2",
    name: "Tas Rajut Handmade - Tote Bag Unik",
    price: 85000,
    originalPrice: 100000,
    rating: 4.6,
    reviewCount: 45,
    image: "https://images.unsplash.com/photo-1626207170012-718f97da4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0cyUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODc2NzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Kreasi Mahasiswa ITB",
    location: "Bandung",
    category: "Fashion"
  },
  {
    id: "3",
    name: "Kopi Robusta Premium - Biji Kopi Pilihan",
    price: 65000,
    rating: 4.9,
    reviewCount: 203,
    image: "https://images.unsplash.com/photo-1656360088907-5109c245851d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzU4NzY3OTM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Kopi Nusantara",
    location: "UI",
    category: "Minuman"
  },
  {
    id: "4",
    name: "Kemeja Batik Modern - Limited Edition",
    price: 120000,
    originalPrice: 150000,
    rating: 4.7,
    reviewCount: 89,
    image: "https://images.unsplash.com/photo-1626207170012-718f97da4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0cyUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODc2NzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Batik Nusantara Co.",
    location: "UNS",
    category: "Fashion",
    isNew: true
  },
  {
    id: "5",
    name: "Brownies Coklat Homemade - Box Isi 6",
    price: 45000,
    rating: 4.5,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1758432370137-bda5e8a097b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwZm9vZHxlbnwxfHx8fDE3NTg3Njc5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Sweet Corner",
    location: "UNAIR",
    category: "Makanan"
  },
  {
    id: "6",
    name: "Gelas Keramik Unik - Set of 4",
    price: 95000,
    originalPrice: 120000,
    rating: 4.8,
    reviewCount: 67,
    image: "https://images.unsplash.com/photo-1626207170012-718f97da4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0cyUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODc2NzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Keramik Seni",
    location: "ISI",
    category: "Kerajinan"
  },
  {
    id: "7",
    name: "Template Presentasi PowerPoint Premium",
    price: 35000,
    rating: 4.9,
    reviewCount: 234,
    image: "https://images.unsplash.com/photo-1656360088907-5109c245851d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzU4NzY3OTM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Digital Creative",
    location: "BINUS",
    category: "Digital",
    isNew: true
  },
  {
    id: "8",
    name: "Kaos Kampus Custom - Design Sendiri",
    price: 75000,
    rating: 4.6,
    reviewCount: 112,
    image: "https://images.unsplash.com/photo-1626207170012-718f97da4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0cyUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODc2NzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    seller: "Print Shop",
    location: "ITS",
    category: "Fashion"
  }
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        toast.success(`${product.name} ditambahkan ke keranjang`);
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast.success(`${product.name} ditambahkan ke keranjang`);
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeCartItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    toast.success("Produk dihapus dari keranjang");
  };

  const handleProductClick = (product: Product) => {
    // For now, just add to cart when clicking on product
    addToCart(product);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onLoginClick={() => setIsLoginOpen(true)}
      />
      
      <main>
        <HeroSection />
        <ProductGrid
          products={mockProducts}
          onAddToCart={addToCart}
          onProductClick={handleProductClick}
        />
      </main>

      <Footer />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}