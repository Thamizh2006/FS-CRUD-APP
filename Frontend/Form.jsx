import React, { useState } from "react";
import styled from "styled-components";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";

const Form = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const url = isLogin
      ? "http://localhost:5000/login"
      : "http://localhost:5000/register";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || data.error || "Request failed");
        return;
      }

      // ✅ Store login state in localStorage so Dashboard can access it
      localStorage.setItem("email", email);

      setMsg(isLogin ? "Login successful" : "Registered successfully");
      navigate("/dashboard");
    } catch (err) {
      setMsg("Server error");
    }
  };

  return (
    <StyledWrapper>
      <Header />

      <div className="form-container">
        <p className="title">{isLogin ? "Login" : "Register"}</p>

        <form className="form" onSubmit={submit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="sign" type="submit">
            {isLogin ? "Sign in" : "Register"}
          </button>

          {msg && <p className="message">{msg}</p>}
        </form>

        <p className="signup">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign up" : " Login"}
          </span>
        </p>
      </div>

      <Footer />
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .form-container {
    margin: 110px auto 0;
    width: 320px;
    border-radius: 0.75rem;
    background-color: rgba(17, 24, 39, 1);
    padding: 2rem;
    color: rgba(243, 244, 246, 1);
  }

  .title {
    text-align: center;
    font-size: 1.5rem;
    font-weight: 700;
  }

  .input-group {
    margin-top: 1rem;
  }

  .input-group label {
    display: block;
    margin-bottom: 4px;
    color: rgba(156, 163, 175, 1);
  }

  .input-group input {
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.375rem;
    border: 1px solid rgba(55, 65, 81, 1);
    background: rgba(17, 24, 39, 1);
    color: #fff;
  }

  .sign {
    width: 100%;
    margin-top: 1.5rem;
    padding: 0.75rem;
    background: rgba(167, 139, 250, 1);
    border: none;
    border-radius: 0.375rem;
    font-weight: 600;
    cursor: pointer;
  }

  .message {
    margin-top: 10px;
    color: lightgreen;
    text-align: center;
  }

  .signup {
    margin-top: 1rem;
    text-align: center;
    font-size: 0.75rem;
    color: rgba(156, 163, 175, 1);
  }

  .signup span {
    margin-left: 5px;
    cursor: pointer;
    color: #fff;
  }
`;

export default Form;