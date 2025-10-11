import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, CheckCircle, XCircle, Calendar, Package } from "lucide-react";
import { getCameraById, Camera } from "@/lib/api";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [camera, setCamera] = useState<Camera | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCamera = async () => {
      if (!id) {
        setError("No camera ID provided");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const data = await getCameraById(id);
        setCamera(data);
      } catch (err) {
        console.error("Failed to fetch camera:", err);
        setError("Failed to load camera details. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCamera();
  }, [id]);

  const handleBackClick = () => {
    navigate(-1);
  };

  const getCategoryLabel = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      cameras: "Cameras",
      lenses: "Lenses",
      action: "Action Cameras",
      gimbals: "Gimbals",
      focus: "Follow Focus",
      slider: "Slider",
      drones: "Drones",
      lights: "Lights",
      mic: "Microphones",
      monitors: "Monitors",
    };
    return categoryMap[category] || category;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground text-lg">Loading camera details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !camera) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">Camera Not Found</h1>
            <p className="text-muted-foreground mb-6">{error || "The camera you're looking for doesn't exist."}</p>
            <Button onClick={handleBackClick} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Back Button */}
      <div className="container mx-auto px-4 py-6 mt-24">
        <Button onClick={handleBackClick} variant="ghost" className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-secondary/20">
              <img
                src={camera.image}
                alt={camera.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Image Gallery Placeholder */}
            <div className="grid grid-cols-4 gap-2">
              <div className="aspect-square overflow-hidden rounded-md bg-secondary/20">
                <img
                  src={camera.image}
                  alt={`${camera.name} view 1`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md bg-secondary/20">
                <img
                  src={camera.image}
                  alt={`${camera.name} view 2`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md bg-secondary/20">
                <img
                  src={camera.image}
                  alt={`${camera.name} view 3`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md bg-secondary/20">
                <img
                  src={camera.image}
                  alt={`${camera.name} view 4`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <Badge variant="secondary" className="mb-4">
                {getCategoryLabel(camera.category)}
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">{camera.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(camera.rating || 5)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {camera.rating || "5"}/5
                </span>
              </div>
            </div>

            {/* Availability */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Availability</h3>
                  <div className="flex items-center gap-2">
                    {camera.inStock ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-600 font-medium">In Stock</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-500" />
                        <span className="text-red-600 font-medium">Out of Stock</span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {camera.stockQuantity || 1} unit available
                </p>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Specifications</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium">{getCategoryLabel(camera.category)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stock Quantity</span>
                    <span className="font-medium">{camera.stockQuantity || "Available"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <span className="font-medium">{camera.rating || "5"}/5</span>
                  </div>
                  {camera.specifications.connectivity && camera.specifications.connectivity.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Connectivity</span>
                      <span className="font-medium">{camera.specifications.connectivity.join(", ")}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Product Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Product Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Created</span>
                      <p className="font-medium">{formatDate(camera.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Last Updated</span>
                      <p className="font-medium">{formatDate(camera.updatedAt)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            {/* <div className="space-y-4">
              <Button 
                size="lg" 
                className="w-full"
                disabled={!camera.inStock}
              >
                {camera.inStock ? "Rent This Camera" : "Out of Stock"}
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full"
              >
                Add to Wishlist
              </Button>
            </div> */}

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Professional-grade {camera.name} perfect for {getCategoryLabel(camera.category).toLowerCase()}. 
                  This high-quality equipment delivers exceptional performance and reliability for all your 
                  creative projects. With a {camera.rating || 5}/5 rating, it's trusted by professionals worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
