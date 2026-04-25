# Image Connections - E-Commerce Platform

A production-ready, full-stack e-commerce application for buying and selling phones and accessories.

![Image Connections](https://via.placeholder.com/1200x400?text=Image+Connections+Store)

---

## 📋 Features

### User Features
- ✅ User registration & login with JWT authentication
- ✅ Browse products with search and filtering
- ✅ Product categories (Smartphones, Accessories)
- ✅ Product details page with specifications
- ✅ Shopping cart with persistent storage
- ✅ Secure checkout with Stripe payments
- ✅ Order history and tracking

### Admin Features
- ✅ Admin dashboard
- ✅ Add, edit, and delete products
- ✅ Upload product images to Cloudinary
- ✅ Manage orders and view order statuses
- ✅ View user list
- ✅ Dashboard analytics

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Stripe.js** - Payment processing
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Multer** - File uploads
- **Cloudinary** - Cloud image storage
- **Stripe API** - Payment processing

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local or Atlas connection string)

### External Accounts Required
1. **Cloudinary** - For image hosting (get API keys from [cloudinary.com](https://cloudinary.com))
2. **Stripe** - For payments (create account at [stripe.com](https://stripe.com))

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
cd /workspaces/ecom
git clone https://github.com/yourusername/image-connections-ecommerce.git
cd image-connections-ecommerce
```

### Step 2: Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory with your credentials:

```env
MONGODB_URI=mongodb://localhost:27017/image-connections
JWT_SECRET=your_secure_secret_key
PORT=5000
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret
```

### Step 3: Setup Frontend

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
```

### Step 4: Start MongoDB

Ensure MongoDB is running:

```bash
# If using local MongoDB
mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## 🏃 Running the Application

### Terminal 1: Start Backend Server

```bash
cd backend
npm run dev
```

Backend runs on **http://localhost:5000**

### Terminal 2: Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Frontend runs on **http://localhost:5173** (or next available port)

---

## 📱 Testing the Application

### Regular User Flow
1. Register a new account at the login page
2. Browse products on the home page
3. Add items to cart
4. Proceed to checkout
5. Use Stripe test card: **4242 4242 4242 4242** (any future date, any CVC)

### Admin Features
- Use an admin account (email: `admin@imageconnections.com`)
- Navigate to Admin Dashboard
- Add/edit/delete products
- Manage customer orders

---

## 📂 Project Structure

```
image-connections-ecommerce/
├── frontend/                 # React Vite application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React Context API
│   │   ├── utils/           # Utilities (API, auth, etc.)
│   │   ├── styles/          # Global styles
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                 # Express API server
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── controllers/         # Business logic
│   ├── middleware/          # Custom middleware
│   ├── config/              # Configuration files
│   ├── utils/               # Utility functions
│   ├── uploads/             # Local image storage (fallback)
│   └── server.js
│
├── docs/                    # Documentation
│   ├── API.md              # API endpoints
│   └── SETUP.md            # Detailed setup
│
└── README.md
```

---

## 🔐 Security

- Passwords are hashed with bcryptjs
- JWT tokens for secure authentication
- Protected routes for admin and authenticated users
- Input validation on all endpoints
- CORS enabled for trusted origins
- Environment variables for sensitive data

---

## 🎨 Design System

### Colors
- **Primary:** #0A66FF (Premium Blue)
- **Secondary:** #FFFFFF (White)
- **Accent:** #F3F4F6 (Light Gray)

### Typography
- Font: Inter (or system sans-serif)
- Smooth animations and transitions
- Rounded corners (2xl)
- Premium shadows and spacing

---

## 📖 API Documentation

See [docs/API.md](./docs/API.md) for complete endpoint documentation.

### Key Endpoints

**Auth**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

**Products**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PATCH /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

**Orders**
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders` - Get user's orders (authenticated)
- `GET /api/orders/:id` - Get order details (authenticated)
- `PATCH /api/orders/:id` - Update order status (admin only)

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod` or check Docker container
- Verify `MONGODB_URI` in `.env`
- Check connection string format

### Cloudinary Upload Not Working
- Verify `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`
- Check API keys at https://cloudinary.com/console

### Stripe Test Mode Issues
- Ensure `STRIPE_SECRET_KEY` starts with `sk_test_`
- Use Stripe test card: `4242 4242 4242 4242`

### Frontend Not Connecting to Backend
- Check `VITE_API_URL` matches backend port
- Ensure backend is running on port 5000
- Check CORS configuration in backend

---

## 📈 Performance Optimization

- Images optimized through Cloudinary
- Lazy loading on product listings
- Efficient API request batching
- LocalStorage for cart persistence
- Code splitting with React Router

---

## 🚀 Deployment

### Backend Deployment
- Can be deployed to Heroku, Railway, or Render
- Set environment variables in deployment platform
- Ensure MongoDB Atlas connection (for cloud DB)

### Frontend Deployment
- Can be deployed to Vercel or Netlify
- Build command: `npm run build`
- Set `VITE_API_URL` to production backend URL

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

---

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

## 📧 Support

For issues or questions, please open an issue in the repository.

---

## 🎉 Credits

Built with ❤️ as a complete e-commerce solution using modern web technologies.

---

**Last Updated:** April 2026
