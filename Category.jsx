import React, { useState } from "react";

let Category = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Security", "Data", "Development", "Cloud"];

  return (
    <div className="catagory-bar">
      <ul>
        {categories.map((cat) => (
          <li key={cat}>
            <a
              href="#"
              className={activeCategory === cat ? "selectCatogary" : ""}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory(cat);
              }}
            >
              {cat}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Category;
