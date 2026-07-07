import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFilled = email.trim() !== "" && password.trim() !== "";

  const handleLogin = () => {
    if (isFilled) {
      const existingUser = localStorage.getItem("popxUser");
      if (!existingUser) {
        localStorage.setItem(
          "popxUser",
          JSON.stringify({ fullName: "", email, companyName: "" })
        );
      }
      navigate("/account");
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-title">
        Signin to your <br /> PopX account
      </h1>
      <p className="login-text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <fieldset className="input-box">
        <legend>Email Address</legend>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </fieldset>

      <fieldset className="input-box">
        <legend>Password</legend>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </fieldset>

      <button
        className={isFilled ? "btn-login active" : "btn-login"}
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default Login;