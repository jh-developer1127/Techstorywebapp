import React, { useState } from "react";

const PostCardWithGallery = () => {
  const [likes, setLikes] = useState(0);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const [commented, setCommented] = useState(false);

  const handleLikeClick = () => setLikes(likes + 1);
  const handleSaveClick = () => setSaved(!saved);
  const handleShareClick = () => {
    setShared(true);
    setTimeout(() => setShared(false), 1000);
  };
  const handleCommentClick = () => {
    setCommented(true);
    setTimeout(() => setCommented(false), 1000);
  };

  return (
    <div style={{
      maxWidth: 300,
      margin: "20px auto",
      background: "#fff",
      borderRadius: "12px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      padding: "16px",
      border: "1px solid #ececec",
      fontFamily: "sans-serif",
      userSelect: "none"
    }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
        <img src="https://images.pexels.com/photos/14653174/pexels-photo-14653174.jpeg" style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "#e0e0e0",
          marginRight: 10
        }}/>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Ankit Sharma</div>
          <div style={{ color: "#888", fontSize: 12 }}>2 Hours Ago</div>
        </div>
        <div style={{
          marginLeft: "auto",
          fontSize: 18,
          color: "#999",
          cursor: "pointer",
        }} >...</div>
      </div>
      <div style={{ margin: "14px 0 12px", fontSize: 14, color: "#222" }}>
        There’s nothing like drill of learning Data Structures and Algorithms.
      </div>
      <div style={{
        display: "flex",
        gap: 12,
        marginBottom: 12,
        justifyContent: "flex-start"
      }}>
        <img src="https://tse4.mm.bing.net/th/id/OIP.4Nt_NwW19jG8L8UFT-RgVgHaE7?pid=Api&P=0&h=180" style={{
          width: 65,
          height: 65,
          background: "#ddd",
          borderRadius: 8,
        }}></img>
        <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?cs=srgb&dl=pexels-pixabay-415829.jpg&fm=jpg" style={{
          width: 65,
          height: 65,
          background: "#ddd",
          borderRadius: 8,
        }}></img>
        <div style={{
          width: 65,
          height: 65,
          background: "#f4f4f4",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
          color: "#666",
          fontSize: 15
        }}>
          +2 more
        </div>
      </div>
      <div style={{
        display: "flex",
        gap: 18,
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span style={{ display: "flex", gap: 18 }}>
          <i
            style={{
              fontSize: 18,
              color: "#e74c3c",
              cursor: "pointer",
              transition: "color 0.2s"
            }}
            className={`fa-regular fa-heart${likes > 0 ? " fa-solid" : ""}`}
            title="Like"
            onClick={handleLikeClick}
          ></i>
          <span style={{ fontSize: 15, color: "#444" }}>{likes}</span>
          <i
            style={{
              fontSize: 18,
              color: commented ? "#007aff" : "#444",
              cursor: "pointer",
              transition: "color 0.2s"
            }}
            className="fa-regular fa-comment"
            title="Comment"
            onClick={handleCommentClick}
          ></i>
          <i
            style={{
              fontSize: 18,
              color: shared ? "#00b894" : "#444",
              cursor: "pointer",
              transition: "color 0.2s"
            }}
            className="fa-solid fa-share"
            title="Share"
            onClick={handleShareClick}
          ></i>
        </span>
        <i
          style={{
            fontSize: 18,
            color: saved ? "#ffa500" : "#444",
            cursor: "pointer",
            transition: "color 0.2s"
          }}
          className="fa-regular fa-bookmark"
          title="Save"
          onClick={handleSaveClick}
        ></i>
      </div>
      <div style={{ fontSize: 11, color: "#999", textAlign: "center", marginTop: 6 }}>
        {shared && "Post shared!"}
        {commented && "Comment added!"}
        {saved && "Saved!"}
      </div>
    </div>
  );
};

export default PostCardWithGallery;
