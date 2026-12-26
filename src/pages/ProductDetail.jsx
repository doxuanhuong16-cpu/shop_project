import React, { useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <p>Đang tải sản phẩm...</p>;
  }

  const addToCart = () => {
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
    alert("Sản phẩm đã thêm vào giỏ hàng");
    setNotice("Sản phẩm đã thêm vào giỏ hàng");
    setTimeout(() => {
      setNotice("");
    }, 5000);
  };

  return (
    <>
      <header className="flex mx-auto w-full max-w-6xl items-center justify-between px-4 py-10 sm:px-6 lg:px-8  ">
        <h2 className="text-3xl [font-family:'Playfair_Display',serif]">
          MONALIS
        </h2>
        <div className="flex items-center gap-2 sm:gap-5">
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
      </header>

      <main className="grid grid-cols-1 w-full max-w-6xl mx-auto my-6 gap-6 items-center shadow-lg rounded-2xl border border-gray-200 p-4 sm:px-6 lg:my-16 lg:grid-cols-2 lg:gap-10 lg:p-8">
        <div className="mx-0 sm:mx-5">
          <img
            src={product.image}
            alt={product.title}
            className="w-full max-w-[350px] mx-auto h-auto rounded-xl p-5 border border-slate-100 shadow-2xl"
          />
        </div>
        <div>
          <div className="flex gap-5 items-center flex-wrap">
            <p className="w-fit px-1 bg-[#ee4d2d] text-[15px] text-white whitespace-nowrap shrink-0 ">
              Yêu thích
            </p>
            <h1 className="flex-1 min-w-0 break-words">{product.title}</h1>
          </div>
          <div className="flex gap-10 my-2">
            <div className="flex items-center gap-3">
              <p>{product.rating.rate}</p>
              <Star
                size={20}
                className="fill-yellow-400 text-yellow-400"
              ></Star>
            </div>
            <p className="py-3 border border-[#E8E8E8]"></p>
            <p>{product.rating.count} Đánh giá </p>
          </div>
          <div className="p-5 bg-[#E8E8E8] my-10">
            <p className="text-[#ee4d2d] font-bold text-[40px]">
              {product.price}
            </p>
          </div>
          <p className="flex gap-3 sm:gap-8 items-center text-[15px]">
            {" "}
            <span className="text-gray-500">Phân loại:</span>
            <span className="p-3 border border-gray-400">
              {product.category}
            </span>
          </p>

          <p className="my-7 gap-3 sm:gap-8 flex text-[15px] ">
            <span className="text-gray-500 whitespace-nowrap">Mô tả: </span>
            <span>{product.description}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 text-[15px] ">
            <button
              className="px-12 py-3 border border-[#EE4D2D] text-[#EE4D2D] bg-[#f7d2cb] hover:cursor-pointer"
              onClick={addToCart}
            >
              Thêm giỏ hàng
            </button>

            <button className="bg-[#EE4D2D] px-15 py-3 text-white  hover:cursor-pointer">
              Mua ngay
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProductDetail;
