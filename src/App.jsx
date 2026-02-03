import React, { useState } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import Checkout from "./components/payments/Checkout/Checkout";
import Home from "./Home";
import Shop from "./components/Products/Shop/Shop";
import { CartContext } from "./components/context/CartContext";
import Layout from "./Layout";
import ToastProvider from "./components/context/Toast";
import OrderSuccess from "./components/payments/OrderSuccess";
import MainLayout from "./MainLayout";
import TopBar from "./components/Navbar/TopBar";
import Drinks from "./components/Foods/Drinks/Drinks";
import Sweet from "./components/Foods/Sweet/Sweet";
import Pizza from "./components/Foods/Pizza/Pizza";
import Spicy from "./components/Foods/Spicy/Spicy";
import Salad from "./components/Foods/Salad/Salad";
import Blog from "./components/Products/Pages/Blogs";
import Contact from "./components/Products/Pages/Contaact/Contact";
import AboutUs from "./components/Products/Pages/AboutUs/AboutUs";
import TermsConditions from "./components/Products/Pages/TermsConditions/TermsConditions";
import DarkModeToggle from "./components/Products/Pages/DarkModeToggle/DarkModeToggle";
import HeroBanner from "./components/Products/Pages/HeroBanner/HeroBanner";
import SuccessPage from "./components/Products/Pages/SuccessPage/SuccessPage";
import FAQ from "./components/Products/Pages/FAQ/FAQ";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (prod) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === prod.id);
      if (existing) {
        return prev.map((item) =>
          item.id === prod.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...prod, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  return (
    <div>
      <ToastProvider>
        <CartContext.Provider
          value={{ cart, addToCart, getTotal, updateQuantity, removeFromCart }}
        >
          <BrowserRouter>
            <TopBar />
            <DarkModeToggle />
            <Routes>
              <Route element={<MainLayout />} />

              <Route element={<Layout />}>
                <Route
                  path="/"
                  element={
                    <>
                      <HeroBanner />
                      <Home />
                    </>
                  }
                />
                <Route path="/shop" element={<Shop />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="pages/about" element={<AboutUs />} />
                <Route path="/pages/terms" element={<TermsConditions />} />
                <Route path="/pages/faq" element={<FAQ />} />
                <Route path="/drinks" element={<Drinks />} />
                <Route path="/sweet" element={<Sweet />} />
                <Route path="/pizza" element={<Pizza />} />
                <Route path="/spicy" element={<Spicy />} />
                <Route path="/salad" element={<Salad />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/checkout/:id" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/success" element={<SuccessPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartContext.Provider>
      </ToastProvider>
    </div>
  );
}
