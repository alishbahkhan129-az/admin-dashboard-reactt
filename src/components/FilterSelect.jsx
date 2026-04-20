import React from "react";

const FilterSelect = ({ options, onChange, defaultValue }) => {
  return (
    // This sends only the string (e.target.value) to the parent
    <select className="userFilter" onChange={(e) => onChange(e.target.value)}>
      <option value="">{defaultValue}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default FilterSelect;