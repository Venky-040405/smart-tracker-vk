import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import LoginAndRegister from "../components/LoginAndRegister";

const Login = () => {
  const navigate = useNavigate();
  const [usable, setUsable] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [errtrue, setErrtrue] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: name,
          password: password,
        }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        setError(data.message || "Login successful");
      } else {
        setError(data.message || "Invalid username or password");
      }
    } catch (error) {
      console.error(error.message);
      setError(error.message);
      setTimeout(() => {
        setError("");
        setName("");
        setPassword("");
      }, 2000);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: name,
          password: password,
        }),
      });

      const data = await res.json();
      console.log(data);
      if (res.ok) {
        setError(data.message || "Registration successful");
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error.message);
      setError(error.message);
      setTimeout(() => {
        setError("");
        setName("");
        setPassword("");
      }, 2000);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }
    const Continue = async () => {
      try {
        const res = await fetch("http://localhost:5000/protected", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        console.log(data);
        if (data.message === "Protected route accessed") {
          navigate("/homepage", { replace: true });
        } else {
          localStorage.removeItem("token");
        }
      } catch (err) {
        console.error(err.message);
        setError(err.message);
      }
    };

    Continue();
  });

  return (
    <LoginAndRegister
      name={name}
      password={password}
      usable={usable}
      setUsable={setUsable}
      handleLogin={handleLogin}
      handleRegister={handleRegister}
      setName={setName}
      setPassword={setPassword}
      error={error}
      setError={setError}
      errtrue={errtrue}
      setErrtrue={setErrtrue}
    />
  );
};

export default Login;
