import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import { getProductById } from "../services/productService";
import { useCart } from "../contexts/CartContext.jsx";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { setCart } = useCart();
  useEffect(() => {
    getProductById(id)
      .then((data) => setProduct(data))
      .catch(() => {
        setError("Không tải được sản phẩm. Kiểm tra mạng rồi thử lại.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Đang tải sản phẩm...</p>;
  }
  if (error) {
    return <p className="p-4 text-red-600">{error}</p>;
  }
  if (!product) {
    return <p className="p-4">Không tìm thấy sản phẩm</p>;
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
  };

  const handleBuy = () => {
    addToCart();
    navigate("/cart");
  };

  return (
    <>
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
              <p>{product.rating?.rate}</p>
              <Star
                size={20}
                className="fill-yellow-400 text-yellow-400"
              ></Star>
            </div>
            <p className="py-3 border border-[#E8E8E8]"></p>
            <p>{product.rating?.count} Đánh giá </p>
          </div>
          <div className="p-5 bg-[#E8E8E8] my-10">
            <p className="text-[#ee4d2d] font-bold text-[40px]">
              {product.price}$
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

            <button
              onClick={handleBuy}
              className="bg-[#EE4D2D] px-15 py-3 text-white  hover:cursor-pointer"
            >
              Mua ngay
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProductDetail;
