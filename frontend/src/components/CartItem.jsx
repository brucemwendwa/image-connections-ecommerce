import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg border border-accent">
      {/* Image */}
      <Link to={`/products/${item.id}`} className="w-24 h-24 flex-shrink-0">
        <img
          src={item.image || 'https://via.placeholder.com/100x100'}
          alt={item.name}
          className="w-full h-full object-cover rounded-lg"
        />
      </Link>

      {/* Info */}
      <div className="flex-1">
        <Link
          to={`/products/${item.id}`}
          className="font-bold text-gray-900 hover:text-primary transition"
        >
          {item.name}
        </Link>
        <p className="text-gray-600 text-sm mb-3">${item.price.toFixed(2)}</p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition font-bold"
          >
            -
          </button>
          <span className="px-4 py-1 bg-accent rounded">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition font-bold"
          >
            +
          </button>
        </div>
      </div>

      {/* Price & Remove */}
      <div className="text-right">
        <p className="font-bold text-lg text-primary mb-4">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 hover:text-red-700 transition font-semibold"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
