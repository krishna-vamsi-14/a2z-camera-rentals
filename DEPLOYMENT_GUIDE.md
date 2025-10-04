# 🚀 Deployment Guide for A2Z Cameras

This guide will help you deploy both your **frontend** and **backend (JSON Server)** to production.

---

## 📦 What We're Deploying

1. **Frontend (Vite + React)** → Vercel/Netlify
2. **Backend (JSON Server API)** → Render.com (Free)

---

## 🔧 Step 1: Deploy Backend API (JSON Server) to Render

### Option A: Using Render Dashboard (Recommended)

1. **Create a Render Account**

   - Go to https://render.com
   - Sign up with GitHub

2. **Create New Web Service**

   - Click "New +" → "Web Service"
   - Connect your GitHub repository (`atoz-cameras`)

3. **Configure the Service**

   ```
   Name: atoz-cameras-api
   Environment: Node
   Build Command: npm install
   Start Command: npm run start:api
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - You'll get a URL like: `https://atoz-cameras-api.onrender.com`

### Option B: Using Render Blueprint (Faster)

1. Push your code to GitHub (including the new `server.js` and `render.yaml`)
2. Go to Render Dashboard
3. Click "New +" → "Blueprint"
4. Connect your repository
5. Render will auto-detect `render.yaml` and deploy!

---

## 🌐 Step 2: Update Frontend to Use Production API

After deploying the backend, you'll get a URL like:

```
https://atoz-cameras-api.onrender.com
```

### Update Your `.env` File

Add this to your `.env` file:

```env
VITE_CLOUDINARY_CLOUD_NAME=dto1vuqbz
VITE_CLOUDINARY_UPLOAD_PRESET=atoz-cameras-unsigned
VITE_API_URL=https://atoz-cameras-api.onrender.com
```

**Replace `https://atoz-cameras-api.onrender.com` with your actual Render URL!**

---

## 🚀 Step 3: Deploy Frontend to Vercel

### Using Vercel (Recommended)

1. **Install Vercel CLI** (optional)

   ```bash
   npm install -g vercel
   ```

2. **Deploy via Dashboard**

   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Import your `atoz-cameras` repository

3. **Configure Environment Variables**

   - In Vercel project settings, go to "Environment Variables"
   - Add these three variables:
     ```
     VITE_CLOUDINARY_CLOUD_NAME=dto1vuqbz
     VITE_CLOUDINARY_UPLOAD_PRESET=atoz-cameras-unsigned
     VITE_API_URL=https://atoz-cameras-api.onrender.com
     ```

4. **Deploy**
   - Vercel will auto-detect Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click "Deploy"

### Alternative: Netlify

1. Go to https://netlify.com
2. Click "Add new site" → "Import from Git"
3. Connect GitHub and select your repository
4. Build settings:
   ```
   Build command: npm run build
   Publish directory: dist
   ```
5. Add environment variables in Site settings → Environment variables
6. Deploy!

---

## ✅ Step 4: Test Your Production Setup

1. **Test API**: Visit `https://your-api-url.onrender.com/products`

   - Should return your products JSON

2. **Test Frontend**: Visit your Vercel URL

   - Products page should load products from the API
   - Admin panel should be able to add/delete products

3. **Test Admin Panel**:
   - Login to admin
   - Add a new product with image upload
   - Check if it appears on the Products page

---

## 🔄 How to Update Products After Deployment

### Method 1: Using Admin Panel (Easiest)

1. Go to your deployed site: `https://your-site.vercel.app/admin`
2. Login with credentials
3. Add/delete products using the UI
4. Changes are saved to the backend API automatically

### Method 2: Direct Database Update (Advanced)

If you need to bulk update `db.json`:

1. Update your local `db.json` file
2. Commit and push to GitHub
3. Render will automatically redeploy (if connected to GitHub)

---

## ⚠️ Important Notes

### Free Tier Limitations

**Render Free Tier**:

- API will "sleep" after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- 750 hours/month free

**Solutions**:

- Keep API warm with a ping service (like cron-job.org)
- Upgrade to paid tier ($7/month) for always-on

### Data Persistence

✅ **Your data is safe!** The `db.json` file is part of your deployment and persists across:

- API restarts
- New product additions via admin panel
- Code deployments (as long as you don't overwrite db.json)

⚠️ **Backup Recommendation**:

- Periodically download your `db.json` from the API
- Endpoint: `GET https://your-api-url.onrender.com/db`
- Save it as backup

---

## 🎯 Summary

1. ✅ Deploy backend to **Render** (JSON Server)
2. ✅ Get API URL from Render
3. ✅ Update `.env` with production API URL
4. ✅ Deploy frontend to **Vercel/Netlify**
5. ✅ Add environment variables in Vercel/Netlify
6. ✅ Test admin panel and product management

---

## 🆘 Troubleshooting

### Products not loading on production

- Check if `VITE_API_URL` is set in Vercel environment variables
- Check browser console for CORS errors
- Verify API is accessible: `https://your-api-url.onrender.com/products`

### Admin can't add products

- Check if Cloudinary env variables are set
- Check browser console for upload errors
- Verify API POST endpoint works

### API is slow

- Free tier sleeps after inactivity
- Use UptimeRobot or cron-job.org to ping every 10 minutes

---

## 📞 Need Help?

If you run into issues:

1. Check Render logs: Dashboard → Your Service → Logs
2. Check Vercel logs: Dashboard → Your Project → Deployments → Logs
3. Check browser console for errors (F12)

Happy deploying! 🎉
