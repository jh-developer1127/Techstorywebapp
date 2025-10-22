import React, { useState } from "react";

const images = ["https://tse3.mm.bing.net/th/id/OIP.f6ved8wranJjaO8g0qDStgHaEK?pid=Api&P=0&h=180",
  "https://tse3.mm.bing.net/th/id/OIP.2Mp7Bw5c9FwlIwnovARTJwHaEL?pid=Api&P=0&h=180" ,
  "https://www.pixelstalk.net/wp-content/uploads/2016/06/Photos-Download-Desktop-HD-Car-Wallpapers.jpg" ]; // Example array

const InstaCardWithSlider = () => {
  const [current, setCurrent] = useState(0);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);

  const handlePrev = () => setCurrent(current === 0 ? images.length - 1 : current - 1);
  const handleNext = () => setCurrent(current === images.length - 1 ? 0 : current + 1);

  const handleDoubleClick = () => {
    if (!liked) {
      setLikeCount(likeCount + 1);
      setLiked(true);
    } else {
      setLikeCount(likeCount - 1);
      setLiked(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Instagram Feed Order",
        text: "Why do we use cloud storage instead of just pen drives & hard disks?",
        url: window.location.href
      });
    } else {
      alert("Share not supported on this browser.");
    }
  };

  return (
    <div style={{
      borderRadius: "18px",
      border: "1px solid #eee",
      boxShadow: "0 2px 8px #ddd",
      padding: "14px",
      maxWidth: "350px",
      margin: "32px auto",
      background: "#fff",
      fontFamily: "sans-serif"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "6px",
        fontWeight: "bold"
      }}>
        <span>Instagram Feed Order</span>
        <span style={{ fontSize: "12px", color: "#888" }}>16th Oct</span>
      </div>
      <img
        src={images[current]}
        alt={"Cloud storage"}
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "8px",
          cursor: "pointer"
        }}
        onDoubleClick={handleDoubleClick}
      />
      <div style={{
        fontSize: "14px",
        color: "#555",
        marginBottom: "8px"
      }}>
        <strong>Why do we use cloud storage instead of just pen drives & hard disks?</strong>
        <br />
        Cloud storage = renting space in a giant online warehouse instead of filling your house with cupboards.
        <br />
        <span style={{
          display: "block",
          background: "#e3f0ff",
          borderRadius: "6px",
          marginTop: "6px",
          padding: "4px 8px"
        }}>
          From cupboards at home to warehouses online – cloud storage keeps data limitless & portable.
        </span>
      </div>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        justifyContent: "center",
        marginBottom: "10px"
      }}>
        <button
          onClick={handlePrev}
          style={{
            background: "#eee",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            padding: "5px 10px",
            borderRadius: "6px"
          }}
        >
          ‹
        </button>
        <span>
          {current + 1} / {images.length}
        </span>
        <button
          onClick={handleNext}
          style={{
            background: "#eee",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            padding: "5px 10px",
            borderRadius: "6px"
          }}
        >
          ›
        </button>
      </div>
      <div style={{
        display: "flex",
        gap: "14px",
        color: "#888",
        fontSize: "18px",
        marginTop: "6px",
        alignItems: "center"
      }}>
        <span
          style={{
            color: liked ? "#e44" : "#888",
            fontWeight: "bold",
            cursor: "pointer"
          }}
          onClick={handleDoubleClick}
          title="Double click image to like"
        >
          ♡
        </span>
        <span>{likeCount}</span>
        <span style={{ cursor: "pointer" }}>💬</span>
        <span style={{ cursor: "pointer" }} onClick={handleShare}>↗️</span>
      </div>
    </div>
  );
};

export default InstaCardWithSlider;
