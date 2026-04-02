import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await api.post("/login", { user_id: userId, password: password });
      navigate("/home");
    } catch (err) {
      alert("ID Pengguna atau Kata Sandi salah!");
    }
  };

  return (
    <div className="m-5 min-h-screen flex">
      <form onSubmit={handleLogin}>
        <h2 className="text-2xl font-bold italic text-orange-900">Coffee Valley</h2>
        <h4 className="italic mb-5">
          Taste the love in every cup! <br /> One Alewife Center 3rd Floor{" "}
          <br /> Cambridge, MA 02140
        </h4>
        <div className="mb-4">
          <row>
            <label className="font-bold mr-5">User ID:</label>
            <input
              type="text"
              className="border p-2"
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </row>
        </div>
        <div className="mb-6">
          <row>
            <label className="font-bold mr-1">Password:</label>
            <input
              type="password"
              className="border p-2"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </row>
        </div>
        <button className="float-right font-bold border">Login</button>
      </form>
    </div>
  );
};

export default Login;
