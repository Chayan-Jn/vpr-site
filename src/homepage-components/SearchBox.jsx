import React, { useState } from "react";

const SearchBox = () => {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  const data = ["Home", "About", "Services", "Portfolio", "Clients", "Contact"];

  const handleInput = (e) => {
    const q = e.target.value.toLowerCase();
    setQuery(q);
    if (q) {
      const results = data.filter((item) => item.toLowerCase().includes(q));
      setFiltered(results);
    } else {
      setFiltered([]);
    }
  };

  const handleClick = (item) => {
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setQuery("");
    setFiltered([]);
  };

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={handleInput}
          placeholder="Search here..."
        />
        {filtered.length > 0 && (
          <div className="suggestions">
            {filtered.map((item) => (
              <div key={item} onClick={() => handleClick(item)}>
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="logo-deco"></div>
    </div>
  );
};

export default SearchBox;
