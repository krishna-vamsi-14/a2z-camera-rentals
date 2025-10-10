/**
 * API Client for Camera Management
 *
 * This module handles all API calls to the MongoDB backend server
 * for CRUD operations on cameras.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://atoz-camera-rentals-be.vercel.app";

export interface Camera {
  _id: string;
  name: string;
  category: string;
  image: string;
  specifications: {
    connectivity: string[];
  };
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCameraDto {
  name: string;
  category: string;
  image: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/**
 * Fetch all cameras from the server
 */
export async function getAllCameras(): Promise<Camera[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/cameras`);

    if (!response.ok) {
      throw new Error(`Failed to fetch cameras: ${response.statusText}`);
    }

    const result: ApiResponse<Camera[]> = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching cameras:", error);
    throw error;
  }
}

/**
 * Get a single camera by ID
 */
export async function getCameraById(id: string): Promise<Camera> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/cameras/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch camera: ${response.statusText}`);
    }

    const result: ApiResponse<Camera> = await response.json();
    return result.data;
  } catch (error) {
    console.error(`Error fetching camera ${id}:`, error);
    throw error;
  }
}

/**
 * Create a new camera
 */
export async function createCamera(
  camera: CreateCameraDto
): Promise<Camera> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/cameras`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(camera),
    });

    if (!response.ok) {
      throw new Error(`Failed to create camera: ${response.statusText}`);
    }

    const result: ApiResponse<Camera> = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error creating camera:", error);
    throw error;
  }
}

/**
 * Update an existing camera
 */
export async function updateCamera(
  id: string,
  camera: Partial<CreateCameraDto>
): Promise<Camera> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/cameras/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(camera),
    });

    if (!response.ok) {
      throw new Error(`Failed to update camera: ${response.statusText}`);
    }

    const result: ApiResponse<Camera> = await response.json();
    return result.data;
  } catch (error) {
    console.error(`Error updating camera ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a camera
 */
export async function deleteCamera(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/cameras/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete camera: ${response.statusText}`);
    }
  } catch (error) {
    console.error(`Error deleting camera ${id}:`, error);
    throw error;
  }
}
