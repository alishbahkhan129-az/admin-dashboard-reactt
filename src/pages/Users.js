import React, { useState } from "react";
import SearchInput from "../components/SearchInput";
import FilterSelect from "../components/FilterSelect";
import UsersTable from "../components/UsersTable";

const Users = () => {
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");

  const users = [
    { id: 1, name: "Bilal", email: "bilal@gmail.com", gender: "Male" },
    { id: 2, name: "Sara", email: "sara@gmail.com", gender: "Female" },
    { id: 3, name: "Ahmed", email: "ahmed@gmail.com", gender: "Male" },
    { id: 4, name: "Ayesha", email: "ayesha@gmail.com", gender: "Female" },
  ];

  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(search.toLowerCase()) &&
      (genderFilter === "" || user.gender === genderFilter)
    );
  });

  const genderOptions = [
    { label: "All", value: "" },
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
  ];

  return (
    <div className="users-page-container">
      <h2>Users List</h2>

      <div className="filterGroup">
        <SearchInput
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FIXED: Removed (e) => setGenderFilter(e.target.value) */}
        {/* Because FilterSelect already sends the value string, not the event */}
        <FilterSelect
          options={genderOptions}
          value={genderFilter}
          onChange={(val) => setGenderFilter(val)}
        />
      </div>

      <UsersTable users={filteredUsers} />
    </div>
  );
};

export default Users;