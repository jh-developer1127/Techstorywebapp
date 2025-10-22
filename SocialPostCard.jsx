import React, { useState } from "react";
// import postImg from "./image.jpg"; // update the path as per your project

const SocialPostCard = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState("");

  const handleLike = () => {
    if (!liked) {
      setLikeCount(likeCount + 1);
      setLiked(true);
    } else {
      setLikeCount(likeCount - 1);
      setLiked(false);
    }
  };

  const handleSave = () => {
    setSaved(!saved);
    if (!saved) {
      window.localStorage.setItem("savedPost", postText);
      alert("Post saved! See localStorage for demo.");
    } else {
      window.localStorage.removeItem("savedPost");
      alert("Post removed from saved!");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Ankit Sharma's Post",
        text: postText,
        url: window.location.href
      });
    } else {
      window.alert('Share not supported in this browser.');
    }
  };

  const handleComment = () => {
    let input = window.prompt("Add your comment:");
    if (input && input.trim().length) {
      setComment(input);
    }
  };

  const postText =
    "Watching the games with friends is going to be epic...";

  return (
    <div
      className="card"
      style={{
        background: "#fff",
        maxWidth: "340px",
        margin: "42px auto",
        borderRadius: "16px",
        boxShadow: "0 8px 32px #e7e6ed",
        padding: "20px 24px 16px 24px",
        position: "relative",
      }}
    >
      {/* Header */}
      <div className="card-header" style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
        <div
          className="avatar"
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "#e3e3e8",
            marginRight: "12px",
          }}
        ></div>
        <div className="author-block" style={{ flex: 1 }}>
          <div
            className="author"
            style={{
              fontWeight: "700",
              fontSize: "16px",
              color: "#242629",
            }}
          >
            Ankit Sharma
          </div>
          <div
            className="time"
            style={{ fontSize: "13px", color: "#8b8b8b", marginTop: "2px" }}
          >
            50 Minutes Ago
          </div>
        </div>
        <span
          className="ellipsis"
          style={{
            fontSize: "20px",
            color: "#b3b8be",
            marginLeft: "10px",
            cursor: "pointer",
          }}>
          <i className="fas fa-ellipsis-h"></i>
        </span>
      </div>
      {/* Post Body */}
      <div
        className="card-body"
        id="postBody"
        style={{
          fontSize: "16px",
          color: "#2b2b2c",
          marginBottom: "14px",
          lineHeight: "1.55",
        }}
      >
        {postText}
      </div>
      {/* Post Image */}
      <img
        src={"https://www.pixelstalk.net/wp-content/uploads/2016/06/Photos-Download-Desktop-HD-Car-Wallpapers.jpg"}
        alt="Post"
        style={{
          width: "100%",
          height: "110px",
          borderRadius: "11px",
          marginBottom: "10px",
          objectFit: "cover"
        }}
      />
      {/* Actions */}
      <div
        className="card-actions"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className="action-group" style={{ display: "flex", gap: "30px" }}>
          <button
            className={`action-btn${liked ? " liked" : ""}`}
            onClick={handleLike}
            title="Like"
            style={{
              background: "none",
              border: "none",
              fontSize: "22px",
              color: liked ? "#e44" : "#25282b",
              cursor: "pointer",
              outline: "none",
              transition: "color 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            <span style={{ fontWeight: "bold", fontSize: "15px" }}>{likeCount}</span>
          </button>
          <button
            className="action-btn"
            onClick={handleShare}
            title="Share"
            style={{
              background: "none",
              border: "none",
              fontSize: "22px",
              color: "#25282b",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <i className="fa-solid fa-share"></i>
          </button>
          <button
            className="action-btn"
            onClick={handleComment}
            title="Comment"
            style={{
              background: "none",
              border: "none",
              fontSize: "22px",
              color: "#25282b",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <i className="fa-regular fa-comment"></i>
          </button>
        </div>
        <button
          className={`action-btn${saved ? " saved" : ""}`}
          onClick={handleSave}
          title="Save"
          style={{
            background: "none",
            border: "none",
            fontSize: "22px",
            color: saved ? "#2467e2" : "#25282b",
            cursor: "pointer",
            outline: "none",
            transition: "color 0.2s",
          }}
        >
          <i
            className={saved ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark"}
          ></i>
        </button>
      </div>
      {comment && (
        <div
          className="comment-box"
          style={{
            marginTop: "13px",
            background: "#f3f3f9",
            borderRadius: "8px",
            padding: "9px 12px",
            fontSize: "14px",
            color: "#25282b",
          }}
        >
          <strong>Comment:</strong> {comment}
        </div>
      )}
    </div>
  );
};

export default SocialPostCard;
