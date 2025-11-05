import React from "react";

function UserCard({ name, course, email }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}

export default UserCard;
