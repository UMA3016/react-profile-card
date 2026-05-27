import React, { useState } from "react";
import UserProfile from "./components/UserProfile";
function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      jobTitle: "Frontend Developer",
      company: "Google",
      email: "john@gmail.com",
      phone: "9876543210",
    },
    {
      id: 2,
      name: "Alice",
      jobTitle: "UI Designer",
      company: "Microsoft",
      email: "alice@gmail.com",
      phone: "9123456780",
    },
    {
      id: 3,
      name: "David",
      jobTitle: "Backend Developer",
      company: "Amazon",
      email: "david@gmail.com",
      phone: "9000011111",
    },
  ]);
    const deleteUser = (id) => {
    const filteredUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(filteredUsers);
  };
 return (
    <div>
<h1>User Profile Cards</h1>
{users.map((user) => (
        <UserProfile
          key={user.id}
          id={user.id}
          name={user.name}
          jobTitle={user.jobTitle}
          company={user.company}
          email={user.email}
          phone={user.phone}
          onDelete={deleteUser}
        />
      ))}
</div>
  );
}
export default App;