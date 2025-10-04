# Quick Start - Cloudinary Integration

## ⚡ Quick Setup (5 minutes)

### 1. Get Cloudinary Credentials

Go to [Cloudinary Console](https://console.cloudinary.com/) and note:

- Your **Cloud Name** (visible on dashboard)

### 2. Create Upload Preset

1. Settings → Upload → Upload presets → **"Add upload preset"**
2. Set **Signing Mode** to **"Unsigned"**
3. (Optional) Set **Folder** to `atoz-cameras/products`
4. **Save** and copy the preset name

### 3. Configure Environment

1. Rename `.env.local` to `.env`:

   ```bash
   mv .env.local .env
   ```

2. Edit `.env` with your actual values:
   ```env
   VITE_CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=your_actual_preset_name
   ```

### 4. Restart Server

```bash
npm run dev
```

### 5. Test Upload

1. Go to `http://localhost:5173/admin`
2. Login (username: `admin`, password: `admin123`)
3. Click **"Upload"** tab and select an image
4. Click **"Add Product"**

✅ **Done!** Your images are now stored in Cloudinary.

---

## 📝 What Changed

### Before

- Images converted to base64
- Stored in localStorage (5-10MB limit)
- No real file storage

### After

- Images uploaded to Cloudinary
- Stored in cloud with global CDN
- Fast, optimized, and unlimited storage
- Images saved to `atoz-cameras/products/` folder

---

## 🔥 Features

✅ Real-time upload progress bar  
✅ Drag & drop file upload  
✅ Image preview before upload  
✅ Automatic validation (type, size)  
✅ Error handling with user-friendly messages  
✅ Support for JPEG, PNG, GIF, WebP  
✅ 10MB max file size

---

## 🛠️ Files Modified

- **`src/pages/Admin.tsx`** - Added Cloudinary upload integration
- **`src/lib/cloudinary.ts`** - New utility for image uploads
- **`.env.local`** - Template for environment variables

---

## 📚 Need More Help?

See detailed guide: **[CLOUDINARY_SETUP.md](./CLOUDINARY_SETUP.md)**

---

## 🎯 Example .env File

```env
VITE_CLOUDINARY_CLOUD_NAME=dxyz123abc
VITE_CLOUDINARY_UPLOAD_PRESET=atoz-cameras-unsigned
```

**Note:** Replace with your actual values from Cloudinary dashboard.
