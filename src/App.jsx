import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./component/Home";
import About from "./component/About";
import Register from "./component/Register";
import Login from "./component/Login";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> {" "}
        <Link to="/about">About</Link> {" "}
        <Link to="/register">Register</Link> {" "}
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;