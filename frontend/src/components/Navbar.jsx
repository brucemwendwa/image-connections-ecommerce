import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, isAdmin, logout, getUser } from '../utils/auth';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const user = getUser();
  const isAuth = isAuthenticated();
  const isAdminUser = isAdmin();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartCount = cartItems.length;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">IC</span>
          </div>
          <span className="font-bold text-lg text-gray-800 hidden sm:inline">
            Image Connections
          </span>
        </Link>

        {/* Center Menu */}
        <div className="flex gap-4 items-center">
          <Link
            to="/"
            className="text-gray-600 hover:text-primary transition font-medium"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="text-gray-600 hover:text-primary transition font-medium"
          >
            Products
          </Link>
          {isAdminUser && (
            <Link
              to="/admin"
              className="text-gray-600 hover:text-primary transition font-medium"
            >
              Admin
            </Link>
          )}
        </div>

        {/* Right Menu */}
        <div className="flex gap-4 items-center">
          {/* Cart */}
          <Link
            to="/cart"
            className="relative hover:text-primary transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuth ? (
            <div className="flex gap-2 items-center">
              <span className="text-sm text-gray-600">Hi, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
