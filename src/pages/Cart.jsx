import { useState } from "react";
import { useCart } from "../contexts/CartContext";

const Cart = () => {
  const { cart, setCart } = useCart();
  const cartRemove = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [showQr, setShowQr] = useState(false);
  const amountVnd = Math.round(total * 25000);

  const qrUrl =
    `https://img.vietqr.io/image/ICB-113366668888-compact2.svg` +
    `?amount=${amountVnd}&accountName=DO+XUAN+HUONG`;

  const updateQuantity = (id, change) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item,
      ),
    );
  };

  return (
    <>
      <main>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl text-[#EE4D2D] font-bold">Giỏ hàng </h2>
          <p className="my-4 h-px w-full bg-[#E8E8E8]"></p>
          {cart.length === 0 ? (
            <p>Giỏ hàng đang trống</p>
          ) : (
            cart.map((item) => (
              <div key={item.id}>
                <div className="grid grid-cols-1 items-center gap-3 sm:gap-4 lg:grid-cols-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    width="100"
                    className="ml-10"
                  />
                  <h2>{item.title}</h2>
                  <p className="text-[#EE4D2D]">{item.price}$</p>
                  <div className="flex gap-3">
                    <span>Số lượng: </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                      className="rounded border px-2 disabled:cursor-not-allowed disabled:opacity-40 "
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="rounded border px-2"
                    >
                      +
                    </button>
                  </div>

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
            disabled={cart.length === 0}
            className="bg-[#EE4D2D] px-10 py-3 text-white  hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => setShowQr(true)}
          >
            Thanh toán
          </button>
          {showQr && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="relative w-[90%] max-w-[420px] rounded-md bg-[#333333]/90 px-8 py-7 text-center text-white shadow-xl">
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
