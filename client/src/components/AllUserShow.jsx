import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "../context/User.context.jsx";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const AllUserShow = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUserLocal] = useState(null); // local state for dropdown
  const { setSelectedUserId } = useContext(UserContext);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");

      const res = await axios.get(`${BASE_URL}/users/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(res.data.user || []);
    } catch (err) {
      console.error("Fetch users error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSelect = (e) => {
    const userId = e.target.value;
    setSelectedUserLocal(userId);
    setSelectedUserId(userId); // context update
  };

  return (
    <div className="flex justify-start gap-3 items-center max-w-md mx-auto mt-2 mb-4  bg-white rounded-lg  border-gray-200">
    

      {users.length > 0 ? (
        <select
          value={selectedUser || ""}
          onChange={handleSelect}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="" disabled>
            All users
          </option>
          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name}
            </option>
          ))}
        </select>
      ) : (
        <p className="text-gray-500">No users found</p>
      )}

      {/* {selectedUser && (
        <p className="mt-4 text-gray-600">
          Selected User ID: <span className="font-medium">{selectedUser}</span>
        </p>
      )} */}
    </div>
  );
};

export default AllUserShow;
