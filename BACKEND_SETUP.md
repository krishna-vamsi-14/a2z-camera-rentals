# Backend Setup Guide

## 📦 What Changed

Your app now uses a **backend API** instead of localStorage, which means:

✅ **Products are shared across all browsers** - Admin adds a product, everyone sees it  
✅ **Data persists on the server** - Not just in one browser  
✅ **Cloudinary images** + **Backend storage** = Complete solution

---

## 🚀 Quick Start

### Option 1: Run Frontend + Backend Together (Recommended)

```bash
npm run dev:all
```

This starts:

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:3001

### Option 2: Run Separately

Terminal 1 (Frontend):

```bash
npm run dev
```

Terminal 2 (Backend):

```bash
npm run dev:api
```

---

## 🔧 How It Works

### Architecture

```
┌─────────────┐      HTTP Requests      ┌──────────────┐
│   Browser   │ ──────────────────────► │  JSON Server │
│  (Frontend) │ ◄────────────────────── │   (Backend)  │
└─────────────┘      JSON Responses     └──────────────┘
                                                │
                                                ▼
                                         ┌──────────────┐
                                         │   db.json    │
                                         │  (Database)  │
                                         └──────────────┘
```

### Data Flow

1. **Admin adds product** → Upload image to Cloudinary → Get URL
2. **Save to backend** → POST request to API → Stored in `db.json`
3. **Users view products** → GET request to API → Everyone sees the same data

### Files

- **`db.json`** - Database file (products stored here)
- **`src/lib/api.ts`** - API client (handles all HTTP requests)
- **`src/pages/Products.tsx`** - Fetches products from API
- **`src/pages/Admin.tsx`** - Creates/deletes products via API

---

## 🛠️ API Endpoints

The backend provides a REST API:

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | `/products`     | Get all products   |
| GET    | `/products/:id` | Get single product |
| POST   | `/products`     | Create new product |
| PATCH  | `/products/:id` | Update product     |
| DELETE | `/products/:id` | Delete product     |

---

## 📝 Environment Variables

Add to your `.env` file:

```env
# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=atoz-cameras-unsigned

# API URL
VITE_API_URL=http://localhost:3001
```

---

## 🔍 Testing

### Test Backend API

1. Start the backend:

   ```bash
   npm run dev:api
   ```

2. Open http://localhost:3001/products in browser
3. You should see JSON array of products

### Test Frontend

1. Start frontend + backend:

   ```bash
   npm run dev:all
   ```

2. Go to http://localhost:8080/admin
3. Add a product with Cloudinary upload
4. Open http://localhost:8080/products in a **different browser**
5. You should see the new product! ✅

---

## 🐛 Troubleshooting

### Error: "Failed to load products"

**Solution**: Make sure the backend is running on port 3001

```bash
npm run dev:api
```

### Port 3001 already in use

**Solution**: Kill the process

```bash
# Mac/Linux
lsof -ti:3001 | xargs kill -9

# Or change the port in package.json
"dev:api": "json-server --watch db.json --port 3002"
```

### Products not showing after adding

**Solution**:

1. Check browser console for errors
2. Verify backend is running
3. Check `db.json` file to see if product was added
4. Refresh the page

### CORS errors

JSON Server handles CORS automatically. If you see CORS errors:

1. Make sure both servers are running
2. Clear browser cache
3. Try incognito/private browsing

---

## 📊 Database Management

### View Database

The database is stored in `db.json`. You can:

- Open it in any text editor
- Manually add/edit/delete products
- Restart the API server after manual changes

### Reset Database

To reset to initial products:

```bash
# Backup current data
cp db.json db.backup.json

# Then edit db.json manually or delete it
# The next time you start the API, it will use the default data
```

### Export Data

```bash
# The database is just JSON
cp db.json products-backup-$(date +%Y%m%d).json
```

---

## 🚀 Production Deployment

For production, you'll need a real backend. Options:

### Option 1: Deploy JSON Server (Quick)

**Render.com** (Free):

1. Create account at render.com
2. New → Web Service
3. Connect your GitHub repo
4. Build command: `npm install`
5. Start command: `npx json-server --watch db.json --port $PORT --host 0.0.0.0`
6. Add environment variable: `PORT=10000`
7. Update `.env`: `VITE_API_URL=https://your-app.onrender.com`

### Option 2: Build Real Backend

Use:

- **Node.js + Express** + MongoDB/PostgreSQL
- **Firebase** Firestore
- **Supabase** (PostgreSQL with REST API)
- **AWS Amplify**

### Option 3: Serverless Functions

- **Vercel Functions**
- **Netlify Functions**
- **AWS Lambda**

---

## 🔒 Security Notes

- JSON Server has **no authentication** - It's for development only
- For production, add:
  - User authentication (JWT tokens)
  - Admin role checks
  - Input validation
  - Rate limiting
  - HTTPS only

---

## 📚 Learn More

- [JSON Server Docs](https://github.com/typicode/json-server)
- [REST API Tutorial](https://restfulapi.net/)
- [Deploy to Render](https://render.com/docs)

---

## ✅ Summary

You now have:

- ✅ Backend API for product management
- ✅ Shared data across all users
- ✅ Cloudinary image storage
- ✅ Admin panel with full CRUD operations
- ✅ Real-time updates when products change

Run `npm run dev:all` and test it out! 🎉
