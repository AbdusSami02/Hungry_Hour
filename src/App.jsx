import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/home";
import Menu from "./components/menu";
import Offers from "./components/offers";
import Contact from "./components/contect";
import Proceed from "./components/proceed";
import Footer from "./components/footer";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems.flatMap((item) => {
        if (item.id !== id) {
          return [item];
        }

        const nextQuantity = item.quantity + delta;
        return nextQuantity > 0 ? [{ ...item, quantity: nextQuantity }] : [];
      })
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-orange-50 text-slate-800">
      <Navbar cartCount={totalItems} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <Offers />
              <Menu
                addToCart={addToCart}
                cartItems={cartItems}
                updateCartQuantity={updateCartQuantity}
                removeFromCart={removeFromCart}
              />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route
          path="/checkout"
          element={
            <>
              <Proceed
                cartItems={cartItems}
                subtotal={cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
              />
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
