import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Pages (will be created in next phases)
const Home = () => <div className="p-8"><h1 className="text-4xl font-bold text-primary">Welcome to Image Connections</h1></div>;
const ProductListing = () => <div className="p-8"><h1 className="text-4xl font-bold">Products</h1></div>;
const Cart = () => <div className="p-8"><h1 className="text-4xl font-bold">Cart</h1></div>;
const Login = () => <div className="p-8"><h1 className="text-4xl font-bold">Login</h1></div>;

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
