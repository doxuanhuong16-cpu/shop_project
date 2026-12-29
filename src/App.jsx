import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import { Link, Navigate, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";

import { useAuth } from "./contexts/AuthContext.jsx";

function App() {
  const { username, logout } = useAuth();
  return (
    <Routes>
      <Route element={<MainLayout username={username} onLogout={logout} />}>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="/login"
          element={username ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
          path="*"
          element={
            <main className="p-8 text-center">
              <h1 className="text-3xl font-bold">404 - Không tìm thấy trang</h1>
              <Link to="/" className="mt-4 inline-block text-[#EE4D2D]">
                Về trang chủ
              </Link>
            </main>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
