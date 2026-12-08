import React, { useContext, useEffect } from "react";
import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "../src/components/pages/Home";
import About from "../src/components/pages/About";
import Blogs from "../src/components/pages/Blogs";
import SingleBlog from "../src/components/pages/SingleBlog";
import Navbar from "../src/components/layout/Navbar";
import Footer from "../src/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import Dashboard from "./components/pages/Dashboard";
import Register from "./components/pages/Register";
import Login from "./components/pages/Login";
import AllAuthors from "./components/pages/AllAuthors";
import { Context } from "./main";
import axios from "axios";
import UpdateBlog from "./components/pages/UpdateBlog";
import { API_URL } from "./api";

const App = () => {
  const { setUser, isAuthenticated, setIsAuthenticated, setBlogs, setAuthLoading } =
    useContext(Context);
  const { pathname } = useLocation();

  // Only re-check the session when the auth state flips (login/logout).
  // Depending on `user` here caused an endless request loop, because every
  // response creates a new user object.
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/user/mypro`, {
          withCredentials: true,
        });
        setUser(data.user || {});
        setIsAuthenticated(Boolean(data.user));
      } catch (error) {
        console.error("Error fetching user:", error.response ? error.response.data : error.message);
        setIsAuthenticated(false);
        setUser({});
      } finally {
        setAuthLoading(false);
      }
    };
    fetchUser();
  }, [isAuthenticated]);

  // Refresh the public blog list on navigation so new/updated/deleted blogs show up.
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/blog/all`, {
          withCredentials: true,
        });
        setBlogs(Array.isArray(data.allBlogs) ? data.allBlogs : []);
      } catch (error) {
        setBlogs([]);
      }
    };
    fetchBlogs();
  }, [pathname]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/about" element={<About />} />
        <Route path="/authors" element={<AllAuthors />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blog/update/:id" element={<UpdateBlog />} />
      </Routes>
      <Footer />
      <Toaster />
    </>
  );
};

export default App;
