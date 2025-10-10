import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, Plus, LogOut, Upload, Link, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  uploadImageToCloudinary,
  CloudinaryUploadError,
} from "@/lib/cloudinary";
import {
  getAllProducts,
  createProduct,
  deleteProduct as deleteProductApi,
  Product,
} from "@/lib/api";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    image: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploadMethod, setUploadMethod] = useState<"url" | "upload">("url");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  const categories = [
    { value: "cameras", label: "Cameras" },
    { value: "lenses", label: "Lenses" },
    { value: "action", label: "Action Cameras" },
    { value: "gimbals", label: "Gimbals" },
    { value: "focus", label: "Follow Focus" },
    { value: "slider", label: "Slider" },
    { value: "drones", label: "Drones" },
    { value: "lights", label: "Lights" },
    { value: "mic", label: "Mic" },
    { value: "monitors", label: "Monitors" },
  ];


  const fetchProducts = useCallback(async () => {
    // Initial products data (same as in Products.tsx)
    const fallbackProducts: Product[] = [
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

    try {
      // Check if API URL is configured
      const apiUrl = import.meta.env.VITE_API_URL;
      if (!apiUrl) {
        console.warn("API URL not configured, using fallback data");
        setProducts(fallbackProducts);
        return;
      }
      
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      // Fallback to initial products if API fails
      setProducts(fallbackProducts);
      toast({
        title: "Warning",
        description: "Using offline data. API connection failed.",
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    // Fetch products from API when authenticated
    if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated, fetchProducts]);

  const handleLogin = () => {
    const username = prompt("Enter username:");
    const password = prompt("Enter password:");

    // Simple authentication check
    if (username === "admin" && password === "admin123") {
      setIsAuthenticated(true);
      toast({
        title: "Login Successful",
        description: "Welcome to the admin panel!",
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid username or password",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully",
    });
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);

      // Create preview URL (local preview only, not stored)
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = async () => {
    // Validation
    if (!newProduct.name || !newProduct.category) {
      toast({
        title: "Error",
        description: "Please fill in product name and category",
        variant: "destructive",
      });
      return;
    }

    // Check if image is provided
    if (uploadMethod === "upload" && !imageFile) {
      toast({
        title: "Error",
        description: "Please upload an image",
        variant: "destructive",
      });
      return;
    }

    if (uploadMethod === "url" && !newProduct.image) {
      toast({
        title: "Error",
        description: "Please provide an image URL",
        variant: "destructive",
      });
      return;
    }

    let imageUrl = newProduct.image;

    // Upload to Cloudinary if file upload method is selected
    if (uploadMethod === "upload" && imageFile) {
      setIsUploading(true);
      setUploadProgress(0);

      try {
        const result = await uploadImageToCloudinary(imageFile, (progress) => {
          setUploadProgress(progress.percentage);
        });

        imageUrl = result.secure_url;

        toast({
          title: "Image Uploaded",
          description: "Image uploaded to Cloudinary successfully",
        });
      } catch (error) {
        setIsUploading(false);
        setUploadProgress(0);

        if (error instanceof CloudinaryUploadError) {
          toast({
            title: "Upload Failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Upload Failed",
            description: "Failed to upload image. Please try again.",
            variant: "destructive",
          });
        }
        return;
      } finally {
        setIsUploading(false);
      }
    }

    // Create product via API
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      if (!apiUrl) {
        // Fallback: add to local state only
        const newId = Math.max(...products.map(p => p.id), 0) + 1;
        const createdProduct = {
          id: newId,
          name: newProduct.name,
          category: newProduct.category,
          image: imageUrl,
        };
        
        setProducts([...products, createdProduct]);
        
        toast({
          title: "Product Added (Offline)",
          description: `${createdProduct.name} has been added locally`,
        });
      } else {
        const createdProduct = await createProduct({
          name: newProduct.name,
          category: newProduct.category,
          image: imageUrl,
        });

        // Update local state
        setProducts([...products, createdProduct]);

        toast({
          title: "Product Added",
          description: `${createdProduct.name} has been added successfully`,
        });
      }

      // Reset form
      setNewProduct({ name: "", category: "", image: "" });
      setImageFile(null);
      setImagePreview("");
      setUploadProgress(0);
    } catch (error) {
      console.error("Failed to create product:", error);
      toast({
        title: "Error",
        description: "Failed to add product. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteProduct = async (id: number) => {
    const productToDelete = products.find((p) => p.id === id);
    if (
      confirm(`Are you sure you want to delete "${productToDelete?.name}"?`)
    ) {
      try {
        const apiUrl = import.meta.env.VITE_API_URL;
        if (!apiUrl) {
          // Fallback: remove from local state only
          const updatedProducts = products.filter((p) => p.id !== id);
          setProducts(updatedProducts);
          
          toast({
            title: "Product Deleted (Offline)",
            description: `${productToDelete?.name} has been removed locally`,
          });
        } else {
          await deleteProductApi(id);

          // Update local state
          const updatedProducts = products.filter((p) => p.id !== id);
          setProducts(updatedProducts);

          toast({
            title: "Product Deleted",
            description: `${productToDelete?.name} has been deleted`,
          });
        }
      } catch (error) {
        console.error("Failed to delete product:", error);
        toast({
          title: "Error",
          description: "Failed to delete product. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold">
              Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              Click the button below to login to the admin panel
            </p>
            <Button onClick={handleLogin} className="w-full">
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          {/* Add Product Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add New Product
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="product-name">Product Name</Label>
                <Input
                  id="product-name"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  placeholder="Enter product name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-category">Category</Label>
                <Select
                  value={newProduct.category}
                  onValueChange={(value) =>
                    setNewProduct({ ...newProduct, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Product Image</Label>
                <Tabs
                  value={uploadMethod}
                  onValueChange={(value: "url" | "upload") => {
                    setUploadMethod(value);
                    setImagePreview("");
                    setImageFile(null);
                    setUploadProgress(0);
                    setNewProduct({ ...newProduct, image: "" });
                  }}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger
                      value="url"
                      className="flex items-center gap-2"
                    >
                      <Link className="w-4 h-4" />
                      URL
                    </TabsTrigger>
                    <TabsTrigger
                      value="upload"
                      className="flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Upload
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="url" className="space-y-2">
                    <Input
                      id="product-image-url"
                      value={newProduct.image}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, image: e.target.value })
                      }
                      placeholder="Enter image URL"
                    />
                    {newProduct.image && (
                      <div className="mt-2">
                        <img
                          src={newProduct.image}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-md border"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="upload" className="space-y-2">
                    <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                      <Input
                        id="product-image-file"
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                      <Label
                        htmlFor="product-image-file"
                        className="flex flex-col items-center gap-2 cursor-pointer hover:bg-muted/50 p-4 rounded-md transition-colors"
                      >
                        <Upload className="w-8 h-8 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Click to upload image
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Supports: JPG, PNG, GIF
                        </span>
                      </Label>
                    </div>

                    {imagePreview && (
                      <div className="mt-2">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-md border"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          {imageFile?.name}
                        </p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Uploading...</span>
                    <span className="font-medium">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <Button
                onClick={handleAddProduct}
                className="w-full"
                disabled={isUploading}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Products List */}
          <Card>
            <CardHeader>
              <CardTitle>Existing Products ({products.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-card/50 transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {categories.find((c) => c.value === product.category)
                          ?.label || product.category}
                      </p>
                    </div>
                    <Button
                      onClick={() => handleDeleteProduct(product.id)}
                      variant="destructive"
                      size="sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {products.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No products available. Add your first product!
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
