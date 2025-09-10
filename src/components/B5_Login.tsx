import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function B5_Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });

  const userData = {
    email: "test@gmail.com",
    password: "123456",
    role: "Admin",
  };

  const [error, setError] = useState("");

  // Xử lý submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      form.email === userData.email &&
      form.password === userData.password &&
      form.role === userData.role
    ) {
      localStorage.setItem("isAuth", "true");
      navigate("/account");
    } else {
      setError("Thông tin đăng nhập không đúng!");
    }
  };

  return (
    <div>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập email"
          value={form.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <br />
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          value={form.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, password: e.target.value })
          }
        />
        <br />
        <select
          value={form.role}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="">-- Chọn quyền --</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>
        <br />
        <button type="submit">Đăng nhập</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
