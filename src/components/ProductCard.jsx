import { Link } from "react-router-dom";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="group overflow-hidden rounded-xl transition-all duration-300">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            className="h-[220px] w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </Link>

        <button
          type="button"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[30px] bg-[#ff6d5e] p-3 py-2 text-[12px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:cursor-pointer"
          onClick={() => onAddToCart(product)}
        >
          Thêm giỏ hàng
        </button>
      </div>

      <div className="p-5 text-center">
        <p>{product.title}</p>
        <p className="font-bold text-[#ff6d5e]">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
