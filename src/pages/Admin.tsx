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
import { Trash2, Plus, LogOut, Upload, Link, Loader2, Edit, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  uploadImageToCloudinary,
  CloudinaryUploadError,
} from "@/lib/cloudinary";
import {
  getAllCameras,
  createCamera,
  updateCamera,
  deleteCamera as deleteCameraApi,
  Camera,
} from "@/lib/api";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cameras, setCameras] = useState<Camera[]>([]);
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
  const [editingCamera, setEditingCamera] = useState<Camera | null>(null);
  const [isEditing, setIsEditing] = useState(false);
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
  // Initial cameras data (fallback when API is not available)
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
    ];

    try {
      // Check if API URL is configured
      const apiUrl = import.meta.env.VITE_API_URL;
      if (!apiUrl) {
        setCameras(fallbackCameras);
        return;
      }
      
      const data = await getAllCameras();
      setCameras(data);
      console.log(`Admin: Loaded ${data.length} cameras from API`);
    } catch (error) {
      console.error("Failed to fetch cameras:", error);
      // Fallback to initial cameras if API fails
      setCameras(fallbackCameras);
      toast({
        title: "Warning",
        description: "Using offline data. API connection failed.",
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    // Fetch cameras from API when authenticated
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

  const handleEditCamera = (camera: Camera) => {
    setEditingCamera(camera);
    setIsEditing(true);
    setNewProduct({
      name: camera.name,
      category: camera.category,
      image: camera.image,
    });
    setImagePreview(camera.image);
    setUploadMethod("url"); // Default to URL for editing
  };

  const handleCancelEdit = () => {
    setEditingCamera(null);
    setIsEditing(false);
    setNewProduct({ name: "", category: "", image: "" });
    setImageFile(null);
    setImagePreview("");
    setUploadProgress(0);
  };

  const handleAddProduct = async () => {
    // Validation
    if (!newProduct.name || !newProduct.category) {
      toast({
        title: "Error",
        description: "Please fill in camera name and category",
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

    // Create or update camera via API
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      
      if (!apiUrl) {
        // Fallback: add to local state only
        const newId = Math.max(...cameras.map(c => parseInt(c._id)), 0) + 1;
        const createdCamera = {
          _id: newId.toString(),
          name: newProduct.name,
          category: newProduct.category,
          image: imageUrl,
          specifications: { connectivity: [] },
          inStock: true,
          stockQuantity: 1,
          rating: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        setCameras([...cameras, createdCamera]);
        
        toast({
          title: "Camera Added (Offline)",
          description: `${createdCamera.name} has been added locally`,
        });
      } else {
        if (isEditing && editingCamera) {
          // Update existing camera
          const updatedCamera = await updateCamera(editingCamera._id, {
            name: newProduct.name,
            category: newProduct.category,
            image: imageUrl,
          });

          // Update local state
          setCameras(cameras.map(c => c._id === editingCamera._id ? updatedCamera : c));

          toast({
            title: "Camera Updated",
            description: `${updatedCamera.name} has been updated successfully`,
          });

          // Reset edit mode
          handleCancelEdit();
        } else {
          // Create new camera
          const createdCamera = await createCamera({
            name: newProduct.name,
            category: newProduct.category,
            image: imageUrl,
          });

          // Update local state
          setCameras([...cameras, createdCamera]);

          toast({
            title: "Camera Added",
            description: `${createdCamera.name} has been added successfully`,
          });
        }
      }

      // Reset form only if not editing
      if (!isEditing) {
        setNewProduct({ name: "", category: "", image: "" });
        setImageFile(null);
        setImagePreview("");
        setUploadProgress(0);
      }
    } catch (error) {
      console.error("Failed to create/update camera:", error);
      toast({
        title: "Error",
        description: "Failed to save camera. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCamera = async (id: string) => {
    const cameraToDelete = cameras.find((c) => c._id === id);
    if (
      confirm(`Are you sure you want to delete "${cameraToDelete?.name}"?`)
    ) {
      try {
        const apiUrl = import.meta.env.VITE_API_URL;
        if (!apiUrl) {
          // Fallback: remove from local state only
          const updatedCameras = cameras.filter((c) => c._id !== id);
          setCameras(updatedCameras);
          
          toast({
            title: "Camera Deleted (Offline)",
            description: `${cameraToDelete?.name} has been removed locally`,
          });
        } else {
          await deleteCameraApi(id);

          // Update local state
          const updatedCameras = cameras.filter((c) => c._id !== id);
          setCameras(updatedCameras);

          toast({
            title: "Camera Deleted",
            description: `${cameraToDelete?.name} has been deleted`,
          });
        }
      } catch (error) {
        console.error("Failed to delete camera:", error);
        toast({
          title: "Error",
          description: "Failed to delete camera. Please try again.",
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
                {isEditing ? (
                  <>
                    <Edit className="w-5 h-5" />
                    Edit Camera
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    Add New Camera
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="camera-name">Camera Name</Label>
                <Input
                  id="camera-name"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  placeholder="Enter camera name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="camera-category">Category</Label>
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
                <Label>Camera Image</Label>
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
                      id="camera-image-url"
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
                        id="camera-image-file"
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                      <Label
                        htmlFor="camera-image-file"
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

              <div className="flex gap-2">
                <Button
                  onClick={handleAddProduct}
                  className="flex-1"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : isEditing ? (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Update Camera
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Camera
                    </>
                  )}
                </Button>
                {isEditing && (
                  <Button
                    onClick={handleCancelEdit}
                    variant="outline"
                    disabled={isUploading}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Cameras List */}
          <Card>
            <CardHeader>
              <CardTitle>Existing Cameras ({cameras.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {cameras.map((camera) => (
                  <div
                    key={camera._id}
                    className={`flex items-center gap-4 p-4 border rounded-lg transition-colors ${
                      editingCamera?._id === camera._id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-card/50"
                    }`}
                  >
                    <img
                      src={camera.image}
                      alt={camera.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{camera.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {categories.find((c) => c.value === camera.category)
                          ?.label || camera.category}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleEditCamera(camera)}
                        variant="outline"
                        size="sm"
                        disabled={isEditing}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteCamera(camera._id)}
                        variant="destructive"
                        size="sm"
                        disabled={isEditing}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {cameras.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No cameras available. Add your first camera!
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
