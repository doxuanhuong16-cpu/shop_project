import { Car } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Cart = ({ cart, setCart }) => {
  const cartRemove = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [showQr, setShowQr] = useState(false);
  const amountVnd = Math.round(total * 1000);

  const qrUrl =
    `https://img.vietqr.io/image/ICB-113366668888-compact2.svg` +
    `?amount=${amountVnd}&accountName=DO+XUAN+HUONG`;

  return (
    <>
      <header className="flex mx-auto w-full max-w-6xl items-center justify-between px-4 py-10 sm:px-6 lg:px-8 ">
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
      <main>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl text-[#EE4D2D] font-bold">Giỏ hàng </h2>
          <p className="my-4 h-px w-full bg-[#E8E8E8]"></p>
          {cart.length === 0 ? (
            <p>Giỏ hàng đang trống</p>
          ) : (
            cart.map((item) => (
              <div>
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-3 sm:gap-4 lg:grid-cols-5"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width="100"
                    className="ml-10"
                  />
                  <h2>{item.title}</h2>
                  <p className="text-[#EE4D2D]">{item.price}$</p>
                  <p>Số lượng: {item.quantity}</p>
                  <button
                    onClick={() => cartRemove(item.id)}
                    className="text-gray-400 hover:cursor-pointer"
                  >
                    Xóa
                  </button>
                </div>
                <p className="my-4 h-px w-full bg-[#E8E8E8]"></p>
              </div>
            ))
          )}
        </div>
        <div className="flex mx-auto w-full max-w-6xl justify-end gap-15 items-center">
          <p className="text-[20px]">Tổng tiền: {total.toFixed(2)}</p>
          <button
            className="bg-[#EE4D2D] px-10 py-3 text-white  hover:cursor-pointer"
            onClick={() => setShowQr(true)}
          >
            Thanh toán
          </button>
          {showQr && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="relative w-[420px] rounded-md bg-[#333333]/90 px-8 py-7 text-center text-white shadow-xl">
                <button
                  className="absolute right-3 top-2 text-2xl text-white/70 hover:cursor-pointer"
                  onClick={() => setShowQr(false)}
                >
                  ×
                </button>

                <h2 className="mb-4 text-lg font-semibold">
                  Quét mã để thanh toán
                </h2>
                <img
                  src={qrUrl}
                  alt="Mã QR thanh toán"
                  className="mx-auto w-52 rounded bg-white p-2"
                />

                <p className="mt-3">Tổng tiền: {total.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Cart;
