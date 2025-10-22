import React, { useRef } from "react";

const PostSlider = () => {
  const courseListRef = useRef(null);

  // Your distinct image URLs
  const images = [
    "https://image2url.com/images/1760697235605-ae3a1f09-cd29-4480-8259-63866ded35bc.jpg",
    "https://image2url.com/images/1760697260528-691f68e8-6ab2-48ab-bc18-f44d35b4d642.jpg",
    "https://image2url.com/images/1760697278279-785a5575-9c3b-4108-a3e6-cafec982dbf8.jpg",
    "https://image2url.com/images/1760697296748-45ac5bd3-7cf6-4bd1-80ee-fb9ecbefa95d.jpg"
  ];

  return (
    <>
   
      <div className="container" style={{ padding: 10, margin: 10, marginBottom: 20 }}>
        <div className="slider-wrapper">
          <div
            ref={courseListRef}
            className="post-list"
            style={{ overflowX: "auto", display: "flex", gap: "12px" }}
          >
            {images.map((img, idx) => (
              <img
                src={img}
                alt={`course-${idx}`}
                key={idx}
                className="post-box"
                style={{ width: 400, height: 220  ,  borderRadius:2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PostSlider;
