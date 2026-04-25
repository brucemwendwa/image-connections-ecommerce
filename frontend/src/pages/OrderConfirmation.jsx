import { useParams, useNavigate } from 'react-router-dom';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4 bg-green-50">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-12 h-12 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        {/* Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Order Confirmed!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        {/* Order ID */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
          <p className="text-gray-600 text-sm mb-2">Order ID:</p>
          <p className="text-2xl font-mono font-bold text-primary break-all">
            {orderId}
          </p>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-gray-700 mb-3">
            📧 A confirmation email has been sent to your email address
          </p>
          <p className="text-gray-700">
            🚚 You will receive shipping updates via email
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate('/products')}
            className="border border-primary text-primary px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
