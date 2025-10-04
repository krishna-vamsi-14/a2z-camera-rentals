import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import productsHero from "@/assets/products-hero.jpg";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getAllProducts, Product } from "@/lib/api";

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleProducts, setVisibleProducts] = useState(12);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial products data
  const initialProducts: Product[] = [
    {
      id: 1,
      name: "SONY S3",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 2,
      name: "SONY R5",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 3,
      name: "SONY R4",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 4,
      name: "SONY R3",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 5,
      name: "SONY FX9",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
    },
    {
      id: 6,
      name: "SONY FX6",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
    },
    {
      id: 7,
      name: "SONY FX3",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 8,
      name: "SONY A7 M4",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 9,
      name: "SONY A7 M3",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 10,
      name: "SONY VENICE 2",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
    },
    {
      id: 11,
      name: "SONY VENICE 2 WITH RIALTO",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
    },
    {
      id: 12,
      name: "NIKON Z8",
      category: "cameras",
      image:
        "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
    },
    {
      id: 13,
      name: "Canon EF 24-70mm f/2.8L",
      category: "lenses",
      image:
        "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80",
    },
    {
      id: 14,
      name: "Sony FE 70-200mm f/2.8",
      category: "lenses",
      image:
        "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80",
    },
    {
      id: 15,
      name: "Sigma 35mm f/1.4",
      category: "lenses",
      image:
        "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=400&q=80",
    },
    {
      id: 16,
      name: "GoPro Hero 12",
      category: "action",
      image:
        "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&q=80",
    },
    {
      id: 17,
      name: "DJI Osmo Action 4",
      category: "action",
      image:
        "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&q=80",
    },
    {
      id: 18,
      name: "DJI RS 3 Pro",
      category: "gimbals",
      image:
        "https://images.unsplash.com/photo-1589492477829-f2e8e5d0fd3f?w=400&q=80",
    },
    {
      id: 19,
      name: "Zhiyun Crane 3S",
      category: "gimbals",
      image:
        "https://images.unsplash.com/photo-1589492477829-f2e8e5d0fd3f?w=400&q=80",
    },
    {
      id: 20,
      name: "Tilta Nucleus-M",
      category: "focus",
      image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",
    },
  ];

  useEffect(() => {
    // Fetch products from API
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again later.");
        // Fallback to initial products if API fails
        setProducts(initialProducts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Calculate category counts dynamically based on current products
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "all") return products.length;
    return products.filter((product) => product.category === categoryId).length;
  };

  const categories = [
    { id: "all", name: "All Products", count: getCategoryCount("all") },
    { id: "cameras", name: "Cameras", count: getCategoryCount("cameras") },
    { id: "lenses", name: "Lenses", count: getCategoryCount("lenses") },
    { id: "action", name: "Action Cameras", count: getCategoryCount("action") },
    { id: "gimbals", name: "Gimbals", count: getCategoryCount("gimbals") },
    { id: "focus", name: "Follow Focus", count: getCategoryCount("focus") },
    { id: "slider", name: "Slider", count: getCategoryCount("slider") },
    { id: "drones", name: "Drones", count: getCategoryCount("drones") },
    { id: "lights", name: "Lights", count: getCategoryCount("lights") },
    { id: "mic", name: "Mic", count: getCategoryCount("mic") },
    { id: "monitors", name: "Monitors", count: getCategoryCount("monitors") },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={productsHero}
            alt="Products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in-up">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Browse our camera rental collection
          </p>
          <h1 className="text-6xl md:text-8xl font-display font-black text-foreground tracking-tight">
            PRODUCTS
          </h1>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12">
            {/* Sidebar - Search & Categories */}
            <aside className="space-y-8">
              {/* Search */}
              <div className="space-y-4 animate-fade-in">
                <h3 className="text-xl font-bold text-foreground uppercase">
                  Product Search
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-card border-border"
                  />
                </div>
              </div>

              {/* Categories */}
              <div
                className="space-y-4 animate-fade-in"
                style={{ animationDelay: "0.1s" }}
              >
                <h3 className="text-xl font-bold text-foreground uppercase">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 group ${
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-card hover:bg-card/80 text-foreground hover:text-primary"
                      }`}
                    >
                      <span className="text-sm font-medium">
                        {category.name}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          selectedCategory === category.id
                            ? "bg-primary-foreground/20"
                            : "bg-muted text-muted-foreground group-hover:bg-primary/10"
                        }`}
                      >
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="space-y-12">
              {/* Loading State */}
              {isLoading && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">
                    Loading products...
                  </p>
                </div>
              )}

              {/* Error State */}
              {error && !isLoading && (
                <div className="text-center py-16">
                  <p className="text-destructive text-lg">{error}</p>
                </div>
              )}

              {/* Products */}
              {!isLoading && !error && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {displayedProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-scale-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {/* Product Image */}
                      <div className="aspect-square overflow-hidden bg-secondary/20">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="p-4 text-center">
                        <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          {product.name}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {!isLoading &&
                !error &&
                filteredProducts.length > visibleProducts && (
                  <div className="flex justify-center animate-fade-in">
                    <Button
                      onClick={() => setVisibleProducts((prev) => prev + 12)}
                      variant="default"
                      size="lg"
                      className="px-12"
                    >
                      Load More
                    </Button>
                  </div>
                )}

              {/* No Results */}
              {!isLoading && !error && filteredProducts.length === 0 && (
                <div className="text-center py-16 animate-fade-in">
                  <p className="text-muted-foreground text-lg">
                    No products found matching your criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
