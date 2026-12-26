import { useEffect, useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import { Routes, Route } from "react-router-dom";
import { use } from "react";

function App() {
  const [cart, setCart] = useState(() => {
    const saveCart = localStorage.getItem("cart");
    return saveCart ? JSON.parse(saveCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  return (
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route
        path="/products/:id"
        element={<ProductDetail cart={cart} setCart={setCart}></ProductDetail>}
      ></Route>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route
        path="/cart"
        element={<Cart cart={cart} setCart={setCart}></Cart>}
      ></Route>
    </Routes>
  );
}

export default App;
