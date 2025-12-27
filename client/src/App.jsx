import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Shop from './pages/Shop';
import CartDrawer from './components/CartDrawer';
import Placeholder from './pages/Placeholder';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';

function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <WishlistProvider>
          <div className="app">
            <ScrollToTop />
            <Header />
            <CartDrawer />
            <main className="flex-grow"> {/* Retaining main wrapper for syntactic correctness */}
              <Routes>
                <Route path="/" element={<Home />} />

                {/* Shopping Routes */}
                <Route path="/shop" element={<Shop />} />
                <Route path="/categories" element={<Shop />} />
                <Route path="/new-arrivals" element={<Shop />} />
                <Route path="/best-sellers" element={<Shop />} />
                <Route path="/deals" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/wishlist" element={<Wishlist />} />

                {/* Checkout Flow */}
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Info Routes */}
                <Route path="/cart" element={<Placeholder />} /> {/* Placeholder for cart, as it was in original */}
                <Route path="*" element={<Home />} /> {/* Fallback route */}
              </Routes>
            </main>
            <Footer />
          </div>
        </WishlistProvider>
      </ToastProvider>
    </CartProvider>
  )
}

export default App
