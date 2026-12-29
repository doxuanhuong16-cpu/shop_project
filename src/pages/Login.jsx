import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert("Vui lòng nhập tên đăng nhập và mật khẩu");
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await loginUser(username, password);

      const data = await response.json();

      if (!response.ok || !data.token) {
        alert("Tên đăng nhập hoặc mật khẩu không đúng");
        return;
      }

      login(data.token, username);
      navigate("/");
    } catch (error) {
      console.error("Login request failed:", error);
      alert("Không gọi được FakeStore API. Kiểm tra kết nối hoặc thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded bg-[#EE4D2D] p-3 text-white hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>
      </main>
    </>
  );
};

export default Login;
