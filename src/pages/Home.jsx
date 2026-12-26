import React, { useState } from "react";
import { useEffect } from "react";
import { data, Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <div>
      <div className="flex mx-auto w-full max-w-6xl items-center justify-between px-4 py-10 sm:px-6 lg:px-8 ">
        <h2 className="text-3xl [font-family:'Playfair_Display',serif]">
          MONALIS
        </h2>
        <div className="flex items-center gap-3 sm:gap-6">
          <Link to="/" className="text-xl">
            Trang chủ
          </Link>
          <Link to="/login" className="whitespace-nowrap text-xl">
            Đăng nhập
          </Link>
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="w-5 h-5"
            >
              <path
                fill="rgb(233, 15, 73)"
                d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"
              />
            </svg>

            <Link to="/cart" className="whitespace-nowrap text-xl">
              Giỏ hàng
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-[#F5F2EB]">
        <div className="mx-auto w-full max-w-5xl h-[260px] overflow-hidden sm:[360px] lg:[500px] ">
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
          {products.map((product) => (
            <div className="group overflow-hidden transition-all duration-300 rounded-xl">
              <div key={product.id} className="relative overflow-hidden">
                <Link to={`/products/${product.id}`} className="block">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-[220px] rounded-xl group-hover:scale-110 object-contain transition-transform duration-500"
                  ></img>
                </Link>
                <button
                  type="button"
                  className="p-3 py-2 text-[12px] rounded-[30px] bg-[#ff6d5e] absolute bottom-3  left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:cursor-pointer"
                >
                  Thêm giỏ hàng
                </button>
              </div>
              <div className="p-5 text-center ">
                <p>{product.title}</p>
                <p className="text-[#ff6d5e] font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 bg-[#e2e1e1] p-7 text-center">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[30px] mb-5 [font-family:'Playfair_Display',serif]">
            MONALIS
          </h2>

          <p className="mb-3">Tầng 6, Đường số 11, Thủ Đức</p>
          <p className="mb-3">1900 6067</p>
          <p className="mb-3">@2026 Crafted by Xuân Hương Đỗ.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
