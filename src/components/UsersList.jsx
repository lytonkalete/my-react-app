// src/components/UsersList.jsx
import React, { useEffect, useState } from "react";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = () => {
    setLoading(true);
    setError("");

    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not fetch users.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="users-container">
      <h2 className="title">User List</h2>

      <button className="refresh-btn" onClick={fetchUsers}>Refresh</button>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <ul className="users-list">
          {users.map((u) => (
            <li key={u.id} className="user-item">
              {u.first_name} {u.last_name} — {u.course}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
