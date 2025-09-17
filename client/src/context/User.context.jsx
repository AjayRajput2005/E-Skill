import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState(null);

  // 🔹 fresh token getter
  const getToken = () => localStorage.getItem("token");

  const fetchUsers = async () => {
    const token = getToken();
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data.users || []); 
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const loginUser = async (email, password) => {
    try {
      const res = await axios.post(`${BASE_URL}/users/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      // login ke baad refresh users
      fetchUsers();
      return res.data;
    } catch (err) {
      console.error("Error logging in:", err);
      throw err;
    }
  };

const registerUser = async (userData, onLogin, navigate) => {
  try {
    const res = await axios.post(`${BASE_URL}/users/register`, userData);
    
    if (res.status === 201) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userId", res.data.user._id);

      setUsers((prev) => [...prev, res.data.user]);

      onLogin?.();
      navigate("/dashboard");
    }
  } catch (err) {
    console.error("Error registering user:", err);
  }
};


  const updateUser = async (userId, updatedData) => {
    const token = getToken();
    if (!token) return;
    try {
      const res = await axios.put(`${BASE_URL}/users/${userId}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? res.data.user || res.data : u))
      );
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  const deleteUser = async (userId) => {
    const token = getToken();
    if (!token) return;
    try {
      await axios.delete(`${BASE_URL}/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []); // run once on mount

  return (
    <UserContext.Provider
      value={{
        users,
        loading,
        selectedUserId,
        setSelectedUserId,
        fetchUsers,
        registerUser,
        updateUser,
        deleteUser,
        loginUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
