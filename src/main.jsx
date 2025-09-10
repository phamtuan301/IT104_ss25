import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { StrictMode } from "react";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import Home1 from "./pages/Home1";
import Product from "./pages/Product";
import Detail from "./pages/Detail";
import HomePage from "./pages/HomePage";
import CustomLink from "./pages/CustomLink";
import ListUser from "./pages/ListUser";
import UserDetail from "./pages/UserDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <nav style={{ margin: "10px" }}>
        <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
        <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
        <Link to="/contact" style={{ margin: "0 10px" }}>Contact</Link>
      </nav>
      <Header /> 
      <CustomLink/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="*" element={<NotFound />} />
         <Route path="/" element={<Home1 />} />
        <Route path="/product" element={<Product />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/home-page" element={<HomePage />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/listuser" element={<ListUser />} />
        <Route path="/users/:id" element={<UserDetail />} />
         <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
