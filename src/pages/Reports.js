import React, { useState } from "react";
import SearchInput from "../components/SearchInput";

const Reports = () => {
  const [search, setSearch] = useState("");

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div>
      <h1>Reports</h1>
      <SearchInput onChange={handleSearchChange} />
    </div>
  );
};

export default Reports;