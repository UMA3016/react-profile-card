import React, { useState } from "react";
import "./userProfile.css";
function UserProfile({
  id,
  name,
  jobTitle,
  company,
  email,
  phone,
  onDelete,
}) {
const [showDetails, setShowDetails] = useState(false);
 return (
    <div className="card">
     <h2>{name}</h2>
    <p>{jobTitle}</p>
    <p>{company}</p>
      {showDetails && (
        <div>
          <p>Email: {email}</p>
          <p>Phone: {phone}</p>
        </div>
      )}
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Show Less" : "Show More"}
      </button>
      <button
        className="delete-btn"
        onClick={() => onDelete(id)}
      >
        Delete
      </button>
    </div>
  );
}
export default UserProfile;