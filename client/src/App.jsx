import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import Home from "./pages/Home";
import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateTask from "./components/CreateTask";
import AllUserShow from "./components/AllUserShow";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.get(`${BASE_URL}/users/profile`, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
    .then((res) => setRole(res.data.role))
    .catch((err) => console.log(err));
  }, [isLoggedIn]);

  const handleLogin = () => setIsLoggedIn(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setRole("");
    navigate("/");
  };

  return (
    <div>
      <nav className="h-[70px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-20 bg-white text-gray-700 shadow-[0px_4px_25px_0px_#0000000D] transition-all">
        <h1 className="text-2xl font-bold cursor-pointer text-indigo-600" onClick={() => navigate("/")}>
          Task App
        </h1>

        

        <ul className="md:flex hidden items-center gap-10">
          <li><button onClick={() => navigate("/")} className="hover:text-gray-500/80 transition">Home</button></li>
          {!isLoggedIn ? (
            <>
              <li><button onClick={() => navigate("/login")} className="hover:text-gray-500/80 transition">Login</button></li>
              <li><button onClick={() => navigate("/register")} className="hover:text-gray-500/80 transition">Register</button></li>
            </>
          ) : (
            <>
              <li><button onClick={() => navigate("/dashboard")} className="hover:text-gray-500/80 transition">Dashboard</button></li>
              {role === "admin" && (
                <li><button onClick={() => navigate("/create-task")} className="hover:text-gray-500/80 transition">Create Task</button></li>
              )}
              <li><button onClick={handleLogout} className="hover:text-gray-500/80 transition">Logout</button></li>
              <li><AllUserShow /></li>
            </>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={isLoggedIn ? <DashBoard /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onLogin={handleLogin} />} />
        <Route path="/create-task" element={isLoggedIn && role === "admin" ? <CreateTask /> : <Navigate to="/dashboard" />} />
        <Route path="/create-task/:taskId" element={<CreateTask />} />
        <Route path="*" element={<h1 className="text-center mt-10">404 Page Not Found</h1>} />
      </Routes>
    </div>
  );
};

export default App;
