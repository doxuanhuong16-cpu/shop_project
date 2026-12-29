import { useState } from "react";
import { useEffect } from "react";

import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { useCart } from "../contexts/CartContext.jsx";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { setCart } = useCart();

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id,
      );
      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() => {
        setError("Không tải được sản phẩm. Kiểm tra mạng rồi thử lại.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <div>
      <div className="bg-[#F5F2EB]">
        <div className="mx-auto w-full max-w-5xl h-[260px] overflow-hidden sm:h-[360px] lg:h-[500px] ">
          <img
            src="https://bizweb.dktcdn.net/100/383/803/themes/903629/assets/slider_1.jpg?1786354800289"
            className="w-full h-full object-cover object-center"
          ></img>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl mt-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl text-center mb-10 [font-family:'Playfair_Display',serif]">
          DANH SÁCH SẢN PHẨM
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <p className="col-span-full text-center">Đang tải sản phẩm...</p>
          ) : error ? (
            <p className="col-span-full text-center text-red-600">{error}</p>
          ) : products.length === 0 ? (
            <p className="col-span-full text-center">Chưa có sản phẩm</p>
          ) : (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
