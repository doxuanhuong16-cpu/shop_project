import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        alert("Tên đăng nhập hoặc mật khẩu không đúng");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", username);
      navigate("/");
    } catch (error) {
      console.error("Login request failed:", error);
      alert("Không gọi được FakeStore API. Kiểm tra kết nối hoặc thử lại.");
    }
  };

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
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-sm flex-col gap-4 rounded-xl border p-5 sm:mt-16 sm:p-6"
        >
          <h1 className="text-2xl font-bold">Đăng nhập</h1>

          <input
            className="rounded border p-3"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <input
            className="rounded border p-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button className="rounded bg-[#EE4D2D] p-3 text-white hover:cursor-pointer">
            Đăng nhập
          </button>
        </form>
      </main>
    </>
  );
};

export default Login;
