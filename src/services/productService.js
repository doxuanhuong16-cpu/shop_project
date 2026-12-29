const API_URL = "https://fakestoreapi.com/products";

export const getProducts = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Không tải được danh sách sản phẩm.");
  }

  return response.json();
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Không tải được sản phẩm.");
  }

  return response.json();
};
