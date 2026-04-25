import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../utils/api';
import { toast } from '../utils/toast';
import { getUser } from '../utils/auth';
import Loader from '../components/Loader';
import ProtectedRoute from '../components/ProtectedRoute';

function CheckoutContent() {
  const navigate = useNavigate();
  const { cartItems, total, clearCart } = useCart();
  const user = getUser();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const [shippingData, setShippingData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  const tax = total * 0.1;
  const finalTotal = total + tax;

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardData((prev) => ({ ...prev, [name]: value }));
  };

  const validateShipping = () => {
    if (
      !shippingData.address ||
      !shippingData.city ||
      !shippingData.state ||
      !shippingData.zipCode
    ) {
      toast.error('Please fill in all shipping fields');
      return false;
    }
    return true;
  };

  const validateCard = () => {
    if (
      !cardData.cardNumber ||
      !cardData.expiry ||
      !cardData.cvc
    ) {
      toast.error('Please fill in all card fields');
      return false;
    }
    if (cardData.cardNumber.length < 13) {
      toast.error('Invalid card number');
      return false;
    }
    return true;
  };

  const handleCheckout = async () => {
    if (step === 1) {
      if (validateShipping()) {
        setStep(2);
      }
      return;
    }

    if (step === 2) {
      if (validateCard()) {
        setStep(3);
      }
      return;
    }

    // Step 3 - Create order
    if (!validateCard()) return;

    setLoading(true);

    try {
      // Create order with cart items
      const orderData = {
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        shippingAddress: shippingData,
        totalAmount: finalTotal,
      };

      const response = await orderAPI.create(orderData);

      if (response.data.success) {
        const orderId = response.data.order._id;
        
        // Confirm payment (mock mode)
        await orderAPI.confirmPayment(orderId, {
          stripePaymentIntentId: 'mock_payment_' + Date.now(),
        });

        clearCart();
        toast.success('Order placed successfully!');
        navigate(`/order-confirmation/${orderId}`);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to create order'
      );
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-accent">
      {loading && <Loader message="Processing order..." />}

      <div className="max-w-4xl mx-auto">
        {/* Progress */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex items-center gap-4 ${s < 3 ? 'flex-1' : ''}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                  s <= step
                    ? 'bg-primary text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {s}
              </div>
              <div className="text-sm font-semibold text-gray-700 hidden sm:block">
                {s === 1 && 'Shipping'}
                {s === 2 && 'Payment'}
                {s === 3 && 'Review'}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 transition ${
                    s < step ? 'bg-primary' : 'bg-gray-300'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md p-8">
              {/* Step 1: Shipping */}
              {step >= 1 && (
                <div className={step === 1 ? '' : 'opacity-50 pointer-events-none'}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Shipping Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      value={shippingData.name}
                      onChange={handleShippingChange}
                      placeholder="Full Name"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="email"
                      name="email"
                      value={shippingData.email}
                      onChange={handleShippingChange}
                      placeholder="Email"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      name="address"
                      value={shippingData.address}
                      onChange={handleShippingChange}
                      placeholder="Street Address"
                      className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      name="city"
                      value={shippingData.city}
                      onChange={handleShippingChange}
                      placeholder="City"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      name="state"
                      value={shippingData.state}
                      onChange={handleShippingChange}
                      placeholder="State"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      name="zipCode"
                      value={shippingData.zipCode}
                      onChange={handleShippingChange}
                      placeholder="ZIP Code"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      name="country"
                      value={shippingData.country}
                      onChange={handleShippingChange}
                      placeholder="Country"
                      className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {step >= 2 && (
                <div
                  className={`mt-8 pt-8 border-t border-gray-300 ${
                    step === 2 ? '' : 'opacity-50 pointer-events-none'
                  }`}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Payment Information
                  </h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="cardNumber"
                      value={cardData.cardNumber}
                      onChange={handleCardChange}
                      placeholder="Card Number"
                      maxLength="19"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiry"
                        value={cardData.expiry}
                        onChange={handleCardChange}
                        placeholder="MM/YY"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        name="cvc"
                        value={cardData.cvc}
                        onChange={handleCardChange}
                        placeholder="CVC"
                        maxLength="4"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-4">
                    Test card: 4242 4242 4242 4242 | Any future date | Any CVC
                  </p>
                </div>
              )}

              {/* Step 3: Review */}
              {step >= 3 && (
                <div className="mt-8 pt-8 border-t border-gray-300">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Review Your Order
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Shipping To:</p>
                      <p className="font-semibold text-gray-900">
                        {shippingData.address}, {shippingData.city}, {shippingData.state}{' '}
                        {shippingData.zipCode}
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        ✓ Secure checkout powered by Stripe
                        <br />
                        ✓ Free shipping
                        <br />✓ 30-day money-back guarantee
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-8 pt-8 border-t border-gray-300">
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex-1 border border-gray-300 text-gray-900 py-3 rounded-lg hover:bg-gray-100 transition font-semibold"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50"
                >
                  {step === 3
                    ? 'Place Order'
                    : step === 2
                    ? 'Review Order'
                    : 'Continue to Payment'}
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-md p-8 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-300">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">FREE</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-300">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Checkout() {
  return (
    <ProtectedRoute>
      <CheckoutContent />
    </ProtectedRoute>
  );
}
