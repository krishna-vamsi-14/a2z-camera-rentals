import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import productsHero from "@/assets/products-hero.jpg";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getAllCameras, Camera } from "@/lib/api";

const Products = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCameras, setVisibleCameras] = useState(12);
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fallback cameras data (when API is not available)
    const fallbackCameras: Camera[] = [
      {
        _id: "1",
        name: "SONY S3",
        category: "cameras",
        image: "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
        specifications: { connectivity: [] },
        inStock: true,
        stockQuantity: 1,
        rating: 4.5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "2",
        name: "SONY R5",
        category: "cameras",
        image: "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
        specifications: { connectivity: [] },
        inStock: true,
        stockQuantity: 1,
        rating: 4.8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "3",
        name: "SONY R4",
        category: "cameras",
        image: "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
        specifications: { connectivity: [] },
        inStock: true,
        stockQuantity: 1,
        rating: 4.7,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "4",
        name: "SONY R3",
        category: "cameras",
        image: "https://images.unsplash.com/photo-1606980635045-197461cf0c2a?w=400&q=80",
        specifications: { connectivity: [] },
        inStock: true,
        stockQuantity: 1,
        rating: 4.6,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "5",
        name: "SONY FX9",
        category: "cameras",
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
        specifications: { connectivity: [] },
        inStock: true,
        stockQuantity: 1,
        rating: 4.9,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Fetch cameras from API (all pages)
    const fetchCameras = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getAllCameras();
        setCameras(data);
        console.log(`Loaded ${data.length} cameras from API`);
      } catch (err) {
        console.error("Failed to fetch cameras:", err);
        setError("Failed to load cameras. Using offline data.");
        // Fallback to initial cameras if API fails
        setCameras(fallbackCameras);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCameras();
  }, []);

  // Calculate category counts dynamically based on current cameras
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "all") return cameras.length;
    return cameras.filter((camera) => camera.category === categoryId).length;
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

  const filteredCameras = cameras.filter((camera) => {
    const matchesCategory =
      selectedCategory === "all" || camera.category === selectedCategory;
    const matchesSearch = camera.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedCameras = filteredCameras.slice(0, visibleCameras);

  const handleCameraClick = (cameraId: string) => {
    navigate(`/products/${cameraId}`);
  };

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
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground text-lg">
                    Loading all products...
                  </p>
                  <p className="text-muted-foreground text-sm mt-2">
                    Fetching from multiple pages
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
                <>
                  <div className="text-center mb-6">
                    <p className="text-muted-foreground text-sm">
                      Showing {filteredCameras.length} of {cameras.length} products
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {displayedCameras.map((camera, index) => (
                    <div
                      key={camera._id}
                      onClick={() => handleCameraClick(camera._id)}
                      className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-scale-in cursor-pointer"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {/* Camera Image */}
                      <div className="aspect-square overflow-hidden bg-secondary/20">
                        <img
                          src={camera.image}
                          alt={camera.name}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Camera Info */}
                      <div className="p-4 text-center">
                        <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          {camera.name}
                        </h3>
                        {/* <p className="text-[10px] text-muted-foreground mt-1">
                          View details
                        </p> */}
                      </div>
                    </div>
                  ))}
                  </div>
                </>
              )}

              {/* Load More Button */}
              {!isLoading &&
                !error &&
                filteredCameras.length > visibleCameras && (
                  <div className="flex justify-center animate-fade-in">
                    <Button
                      onClick={() => setVisibleCameras((prev) => prev + 12)}
                      variant="default"
                      size="lg"
                      className="px-12"
                    >
                      Load More
                    </Button>
                  </div>
                )}

              {/* No Results */}
              {!isLoading && !error && filteredCameras.length === 0 && (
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
