# Cloudinary Integration Setup Guide

This guide will help you set up Cloudinary image uploads for the AtoZ Cameras admin panel.

## Prerequisites

- A Cloudinary account (sign up at [cloudinary.com](https://cloudinary.com))
- Node.js and npm installed

## Step 1: Get Your Cloudinary Credentials

1. Log in to your [Cloudinary Dashboard](https://console.cloudinary.com/)
2. On the dashboard, you'll see:
   - **Cloud Name** (e.g., `dxxxxxxxx`)
   - **API Key**
   - **API Secret**

## Step 2: Create an Upload Preset

For security reasons, we use **unsigned uploads** which don't expose your API secret in the frontend.

1. Go to **Settings** → **Upload** → **Upload presets**
2. Click **"Add upload preset"**
3. Configure the preset:
   - **Preset name**: Choose a name (e.g., `atoz-cameras-unsigned`)
   - **Signing Mode**: Select **"Unsigned"**
   - **Folder**: Enter `.` (optional but recommended for organization)
   - **Allowed formats**: jpg, png, gif, webp
   - **Max file size**: Set to 10MB or your preference
4. Click **"Save"**
5. Copy the **preset name** for the next step

## Step 3: Configure Environment Variables

1. Create a `.env` file in the project root:

```bash
# Create .env file
touch .env
```

2. Add your Cloudinary credentials to `.env`:

```env
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset_name
```

**Example:**

```env
VITE_CLOUDINARY_CLOUD_NAME=dxxxxxxxx
VITE_CLOUDINARY_UPLOAD_PRESET=atoz-cameras-unsigned
```

⚠️ **Important Security Notes:**

- The `.env` file is gitignored and won't be committed to version control
- Never commit your `.env` file to GitHub or public repositories
- Use **unsigned upload presets** to avoid exposing API secrets in frontend code
- For production, consider implementing a backend API for signed uploads

## Step 4: Restart Development Server

After creating the `.env` file, restart your development server:

```bash
npm run dev
```

## Step 5: Test the Upload

1. Navigate to `/admin` in your browser
2. Log in with credentials (username: `admin`, password: `admin123`)
3. Try uploading an image using the "Upload" tab
4. The image should upload to Cloudinary and appear in your product list

## How It Works

### File Upload Flow

1. **User selects a file** → Local preview is generated
2. **Click "Add Product"** → File is uploaded to Cloudinary
3. **Cloudinary processes** → Returns secure HTTPS URL
4. **Product is saved** → URL is stored in localStorage
5. **Images are served** → From Cloudinary's global CDN

### Benefits

✅ **No local storage issues** - Images stored in the cloud
✅ **Automatic optimization** - Cloudinary optimizes images
✅ **Global CDN** - Fast loading from anywhere in the world
✅ **Unlimited storage** - Free tier: 25GB storage, 25GB bandwidth/month
✅ **Transformations** - Resize, crop, format conversion on-the-fly
✅ **Backup** - Images are safely stored in the cloud

### Upload Limits

- **Max file size**: 10MB (configurable in `src/lib/cloudinary.ts`)
- **Supported formats**: JPEG, PNG, GIF, WebP
- **Folder structure**: All images are stored in `atoz-cameras/products/` folder

## Troubleshooting

### Error: "Cloudinary configuration missing"

**Solution**: Make sure your `.env` file exists and contains:

- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_UPLOAD_PRESET`

Then restart the dev server.

### Error: "Upload failed" or 401 Unauthorized

**Solution**:

1. Check that your upload preset exists in Cloudinary
2. Make sure the preset is set to **"Unsigned"** mode
3. Verify the preset name matches exactly (case-sensitive)

### Error: "Invalid file type"

**Solution**: Only JPEG, PNG, GIF, and WebP images are supported. Convert your image to one of these formats.

### Error: "File size too large"

**Solution**: The maximum file size is 10MB. Compress your image or adjust the limit in `src/lib/cloudinary.ts`.

### Images not appearing

**Solution**:

1. Check Cloudinary dashboard → Media Library to see if images were uploaded
2. Verify the image URLs in browser console
3. Check if there are any CORS errors in console

## Viewing Uploaded Images

All uploaded images can be viewed in your [Cloudinary Media Library](https://console.cloudinary.com/console/media_library/folders/):

- Navigate to the `atoz-cameras/products` folder
- You can manage, delete, or edit images here

## Advanced Features

The Cloudinary utility (`src/lib/cloudinary.ts`) includes:

- **Progress tracking** - Real-time upload progress indicator
- **Error handling** - Detailed error messages
- **File validation** - Type and size checks
- **Image optimization** - `getOptimizedImageUrl()` function for transformations

### Example: Get Optimized Image

```typescript
import { getOptimizedImageUrl } from "@/lib/cloudinary";

const optimizedUrl = getOptimizedImageUrl("sample-public-id", {
  width: 400,
  height: 300,
  quality: "auto",
  format: "webp",
});
```

## Free Tier Limits

Cloudinary free tier includes:

- **25 GB** storage
- **25 GB** bandwidth per month
- **Unlimited** transformations
- **Unlimited** images

This is more than enough for most small to medium projects.

## Next Steps

- Consider implementing image transformations for product thumbnails
- Add image validation on upload preset (allowed formats, max dimensions)
- Implement lazy loading for product images
- Consider adding a backend API for signed uploads (more secure)

## Support

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Cloudinary Support](https://support.cloudinary.com/)
- [Upload Presets Guide](https://cloudinary.com/documentation/upload_presets)
