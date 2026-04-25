# Image Connections - Setup Guide

## Prerequisites

- **Node.js** v18 or higher
- **MongoDB** (local or Atlas)
- **npm** or **yarn**
- **Git**

## Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/image-connections-ecommerce.git
cd image-connections-ecommerce
```

## Step 2: Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Create Environment File
Copy `.env.example` to `.env` and update with your credentials:

```bash
cp ../.env.example .env
```

Edit `backend/.env`:
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/image-connections

# Security
JWT_SECRET=your_secure_secret_key_change_this_in_production

# Server
PORT=5000
NODE_ENV=development

# Cloudinary (optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe (optional - for payments)
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret
```

### Start MongoDB

**Option 1: Local MongoDB**
```bash
mongod
```

**Option 2: Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option 3: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a cluster and get your connection string
- Update `MONGODB_URI` in `.env`

### Seed Database with Test Data
```bash
npm run seed
```

This will create:
- Admin user: `admin@imageconnections.com` / `123456`
- Test user: `test@example.com` / `123456`
- 9 sample products (4 smartphones, 5 accessories)

### Start Backend Server
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

---

## Step 3: Frontend Setup

### Install Dependencies
```bash
cd ../frontend
npm install
```

### Create Environment File
```bash
cp ../.env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
```

### Start Frontend Development Server
```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (or next available port)

---

## Step 4: Setup Cloudinary (Optional)

If you want to use Cloudinary for image uploads:

1. Sign up at https://cloudinary.com
2. Go to Dashboard and copy:
   - Cloud Name
   - API Key
   - API Secret
3. Update `backend/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Without Cloudinary, images will fail to upload in product management

---

## Step 5: Setup Stripe (Optional)

If you want to use Stripe for real payments:

1. Sign up at https://stripe.com
2. Go to Developers → API Keys
3. Copy the Secret Key (starts with `sk_test_`)
4. Update `backend/.env`:
   ```env
   STRIPE_SECRET_KEY=sk_test_your_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_key
   ```
5. For webhook testing, install Stripe CLI and run:
   ```bash
   stripe listen --forward-to localhost:5000/webhook/stripe
   ```

Without Stripe setup, payments will work in mock mode.

---

## Testing the Application

### User Flow

1. **Home Page:** http://localhost:5173
2. **Browse Products:** http://localhost:5173/products
3. **Register/Login:** http://localhost:5173/register or /login
   - Use test credentials: `test@example.com` / `123456`
4. **Add to Cart:** Click "Add" button on any product
5. **Checkout:** Go to /cart and click "Proceed to Checkout"
6. **Payment:** Use Stripe test card:
   - Card Number: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., 12/25)
   - CVC: Any 3 digits (e.g., 123)
7. **Order Confirmation:** View order details

### Admin Flow

1. **Login as Admin:** http://localhost:5173/login
   - Email: `admin@imageconnections.com`
   - Password: `123456`
2. **Admin Dashboard:** http://localhost:5173/admin
3. **Manage Products:** Add/Edit/Delete products
4. **Manage Orders:** View and update order statuses
5. **Manage Users:** View registered users

---

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas connection string
- Check `MONGODB_URI` in `.env`

### Port Already in Use
```
Port 5000/5173 is already in use
```
- Kill the process: `lsof -ti:5000 | xargs kill -9`
- Or change the port in `.env` or server config

### Image Upload Not Working
- Ensure Cloudinary credentials are set in `.env`
- Or images will be stored locally in `/backend/uploads/`

### Stripe Payment Not Working
- Ensure Stripe keys are set in `.env`
- Use test card: `4242 4242 4242 4242`
- Check browser console for errors

### Frontend Can't Connect to Backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `frontend/.env`
- Verify CORS is enabled in backend

---

## Project Structure

```
image-connections-ecommerce/
├── backend/
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, upload, etc.
│   ├── config/          # Database config
│   ├── utils/           # Utilities (Stripe, Cloudinary)
│   ├── server.js        # Express app
│   ├── seed.js          # Database seeding
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React Context (Cart)
│   │   ├── utils/       # Utilities (API, Auth)
│   │   ├── styles/      # Global CSS
│   │   └── App.jsx      # Main app
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── docs/                # Documentation
├── .env.example         # Environment template
├── .gitignore
└── README.md
```

---

## Deployment

### Backend Deployment (Heroku Example)
```bash
# Login and create app
heroku login
heroku create image-connections-api

# Set environment variables
heroku config:set MONGODB_URI=<your-atlas-uri>
heroku config:set JWT_SECRET=<your-secret>

# Push to Heroku
git push heroku main
```

### Frontend Deployment (Vercel Example)
```bash
# Login and deploy
npm install -g vercel
vercel

# Set environment variable
# VITE_API_URL=<your-backend-url>
```

---

## Development Tips

### Useful npm Commands

**Backend:**
- `npm run dev` - Start with hot reload
- `npm start` - Start production
- `npm run seed` - Populate test data

**Frontend:**
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### VSCode Extensions Recommended
- REST Client (for testing APIs)
- MongoDB for VS Code (database management)
- Tabnine (AI auto-completion)

### API Testing
Use Postman or VSCode REST Client to test endpoints:
```rest
### Get Products
GET http://localhost:5000/api/products

### Login
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "123456"
}
```

---

## Next Steps

After setup, consider implementing:
1. Product reviews and ratings
2. Wishlist functionality
3. Email notifications
4. Advanced filters and search
5. Product recommendations
6. Order tracking
7. User profile management
8. Admin analytics dashboard
9. SEO optimization
10. Performance monitoring

---

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation in `docs/API.md`
3. Check browser console for frontend errors
4. Check backend logs for API errors
5. Open an issue on GitHub

Happy coding! 🚀
