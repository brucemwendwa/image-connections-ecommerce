import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from '../utils/toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
      {/* Image */}
      <Link to={`/products/${product._id}`}>
        <div className="relative h-48 overflow-hidden bg-accent">
          <img
            src={product.image || 'https://via.placeholder.com/300x200'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link
          to={`/products/${product._id}`}
          className="text-gray-600 text-xs font-semibold mb-2 inline-block bg-accent px-2 py-1 rounded"
        >
          {product.category}
        </Link>

        <Link
          to={`/products/${product._id}`}
          className="block text-gray-900 font-bold text-lg mb-2 hover:text-primary transition line-clamp-2"
        >
          {product.name}
        </Link>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
