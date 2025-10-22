import React, { useEffect, useState } from "react";

const SavedPage = () => {
  const [savedPosts, setSavedPosts] = useState([]);
  useEffect(() => {
    let list = JSON.parse(localStorage.getItem("savedPosts") || "[]");
    setSavedPosts(list);
  }, []);
  return (
    <div>
      <h2>Saved Posts</h2>
      <ul>
        {savedPosts.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default SavedPage;
