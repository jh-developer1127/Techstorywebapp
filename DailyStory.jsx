import React, { useState } from "react";
import PostSlider from "./PostSlider";

let DailyStory = (props) => {
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);

  // Toggle like status and count
  const handleLike = (e) => {
    e.preventDefault();
    if (!liked) {
      setLikeCount(likeCount + 1);
      setLiked(true);
    } else {
      setLikeCount(likeCount - 1);
      setLiked(false);
    }
  };

  // Double click to like/unlike
  const handlePostDoubleClick = (e) => {
    handleLike(e);
  };

  // Share using Web Share API
  const handleShare = (e) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: "Instagram Feed Order",
        text: "Why do we use cloud storage instead of just pen drives & hard disks?",
        url: window.location.href,
      });
    } else {
      alert("Share not supported on this browser.");
    }
  };

  // Add comment prompt
  const handleComment = (e) => {
    e.preventDefault();
    const userComment = window.prompt("Add your comment:");
    if (userComment && userComment.trim().length > 0) {
      setComment(userComment);
    }
  };

  // Save the post
  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);

    // Optionally persist in localStorage for cross-page
    let savedPosts = JSON.parse(localStorage.getItem("savedPosts") || "[]");
    savedPosts.push(props.DailyStory);
    localStorage.setItem("savedPosts", JSON.stringify(savedPosts));
    alert("Post saved!");
  };

  return (
    <>
      <div style={{ padding: 10, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <h3 style={{ alignSelf: "start", marginLeft: 10, fontSize: 30, marginTop: 20 }}>
          {props.DailyStory}
        </h3>
        <div className="Story-main">
          <div className="feed-header">
            <h4>Stories Feed Order</h4>
            <div className="day-container">
              <p className="in-txt">
                <i id="cl-icon" className="fa-solid fa-calendar" />
                14oct
              </p>
              <p className="in-txt">Today</p>
            </div>
          </div>
          <div className="posts-main" style={{ paddingBottom: 30 }} onDoubleClick={handlePostDoubleClick} title="Double click post to like">
            <div className="Post-Slider" style={{ width: 400, height: 220 }}>
              <PostSlider />
            </div>
          </div>
          <div className="btn-main">
            <div className="btn-Left">
              <a onClick={handleLike} href="" style={{ color: liked ? "#e44" : "#888" }} title="Like">
                <i className={`fa-heart ${liked ? "fa-solid" : "fa-regular"}`} />
                <span style={{ marginLeft: 8, fontWeight: "bold" }}>{likeCount}</span>
              </a>
              <a href="" onClick={handleComment}>
                <i className="fa-regular fa-comment" />
              </a>
              <a onClick={handleShare} href="">
                <img style={{ width: 25, height: 25, verticalAlign: "middle" }}
                  src="https://cdn4.iconfinder.com/data/icons/basic-ui-2-line/32/right-forward-next-turn-share-512.png"
                  alt="Share" />
              </a>
            </div>
            <div className="btn-Right">
              <a href="" onClick={handleSave}>
                <i className={`fa-bookmark ${saved ? "fa-solid" : "fa-regular"}`} style={{ color: saved ? "#0078D7" : "#888" }} />
              </a>
            </div>
          </div>
          {comment && (
            <div style={{
              marginTop: 12,
              background: "#f7f7fa",
              padding: "8px 12px",
              borderRadius: "8px",
              fontSize: 15,
              color: "#333",
              width: "100%",
              maxWidth: 260,
              alignSelf: "center"
            }}>
              <strong>Latest Comment:</strong> {comment}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DailyStory;
