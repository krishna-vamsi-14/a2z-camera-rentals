/**
 * Cloudinary Image Upload Utility
 *
 * This utility handles image uploads to Cloudinary using unsigned uploads.
 * Make sure to set up an unsigned upload preset in your Cloudinary dashboard.
 *
 * Setup instructions:
 * 1. Go to Settings > Upload > Upload presets
 * 2. Click "Add upload preset"
 * 3. Set signing mode to "Unsigned"
 * 4. Configure folder (e.g., "atoz-cameras/products")
 * 5. Save and copy the preset name to your .env file
 */

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  bytes: number;
}

interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export class CloudinaryUploadError extends Error {
  constructor(message: string, public readonly statusCode?: number) {
    super(message);
    this.name = "CloudinaryUploadError";
  }
}

/**
 * Uploads an image file to Cloudinary
 * @param file - The image file to upload
 * @param onProgress - Optional callback to track upload progress
 * @returns Promise with the uploaded image URL and metadata
 */
export async function uploadImageToCloudinary(
  file: File,
  onProgress?: (progress: UploadProgress) => void
): Promise<CloudinaryUploadResponse> {
  const cloudName = "dto1vuqbz";
  const uploadPreset = "atoz-cameras-unsigned";

  // Debug logging (remove in production)
  console.log("🔍 Cloudinary Config Check:");
  console.log("Cloud Name:", cloudName ? "✅ Set" : "❌ Missing");
  console.log("Upload Preset:", uploadPreset ? "✅ Set" : "❌ Missing");

  // Validation
  if (!cloudName || !uploadPreset) {
    throw new CloudinaryUploadError(
      "Cloudinary configuration missing. Please check your .env file."
    );
  }

  // Validate file type
  const validTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp",
  ];
  if (!validTypes.includes(file.type)) {
    throw new CloudinaryUploadError(
      "Invalid file type. Please upload a JPEG, PNG, GIF, or WebP image."
    );
  }

  // Validate file size (max 10MB)
  const maxSize = 10 * 1024 * 1024; // 10MB in bytes
  if (file.size > maxSize) {
    throw new CloudinaryUploadError(
      "File size too large. Maximum size is 10MB."
    );
  }

  // Create form data
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", "atoz-cameras/products"); // Organize uploads in a folder

  try {
    // Create XMLHttpRequest for progress tracking
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Track upload progress
      if (onProgress) {
        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            onProgress({
              loaded: event.loaded,
              total: event.total,
              percentage: Math.round((event.loaded / event.total) * 100),
            });
          }
        });
      }

      // Handle completion
      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch (error) {
            reject(
              new CloudinaryUploadError("Invalid response from Cloudinary")
            );
          }
        } else {
          try {
            const error = JSON.parse(xhr.responseText);
            reject(
              new CloudinaryUploadError(
                error.error?.message || "Upload failed",
                xhr.status
              )
            );
          } catch {
            reject(new CloudinaryUploadError("Upload failed", xhr.status));
          }
        }
      });

      // Handle errors
      xhr.addEventListener("error", () => {
        reject(new CloudinaryUploadError("Network error during upload"));
      });

      xhr.addEventListener("abort", () => {
        reject(new CloudinaryUploadError("Upload cancelled"));
      });

      // Send request
      xhr.open(
        "POST",
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`
      );
      xhr.send(formData);
    });
  } catch (error) {
    if (error instanceof CloudinaryUploadError) {
      throw error;
    }
    throw new CloudinaryUploadError("Failed to upload image to Cloudinary");
  }
}

/**
 * Generates an optimized Cloudinary URL with transformations
 * @param publicId - The public ID of the image from Cloudinary
 * @param options - Transformation options
 */
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: "auto" | number;
    format?: "auto" | "jpg" | "png" | "webp";
  } = {}
): string {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    console.error("Cloudinary cloud name not configured");
    return "";
  }

  const { width, height, quality = "auto", format = "auto" } = options;

  let transformations = `q_${quality},f_${format}`;
  if (width) transformations += `,w_${width}`;
  if (height) transformations += `,h_${height}`;

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
}
