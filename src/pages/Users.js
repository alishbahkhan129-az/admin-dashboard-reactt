import React, { useState } from "react"; // hook 

const UserList = () => { // componenet userlist jo user data ko display krne ka kaam kregi, ayr ussy filter krne ka kaam bh kregi//
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");

  const users = [
    { id: 1, name: "Bilal", email: "bilal@gmail.com", gender: "Male" },
    { id: 2, name: "Sara", email: "sara@gmail.com", gender: "Female" },

    { id: 3, name: "Ahmed", email: "ahmed@gmail.com", gender: "Male" },

    { id: 4, name: "Ayesha", email: "ayesha@gmail.com", gender: "Female" },
  ];

  const filteredUsers = users.filter((user) => { // pehle name ko search term se match krna hay
    return (
      user.name.toLowerCase().includes (search.toLowerCase()) && // Check if name includes serch term (case-insensitive) && for gender filter 
      (genderFilter === "" || user.gender === genderFilter) // agr gender filter is empty (show all)
    );
  });

  return (
    <div className="users-page-container">
      <h2 className="userh2">Users List</h2>

      {/* Search */}
      <div className="filterGroup">
      <input className="userSearchbar"
        type="text"
        placeholder="Search by name..."
        onChange={(e) => setSearch(e.target.value)} // Update search state on input change
      />

      {/* Filter */}
      <select className="userFilter" onChange={(e) => setGenderFilter(e.target.value)}> {/* yeh select element user ko filter krne ka option milega*/}
        <option className="filterAll" value="">All</option>
        <option className="filterMale" value="Male">Male</option>
        <option className="filterFemale" value="Female">Female</option>
      </select>
      </div>

<div className="table-container">
      <table className="userTable">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.gender}</td> 
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};
export default UserList;