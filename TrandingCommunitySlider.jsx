import React from "react";

const trendingData = [
  { title: "Tree structure vs Arrays", users: "3K+",Imgsrc:"https://tse4.mm.bing.net/th/id/OIP.4Nt_NwW19jG8L8UFT-RgVgHaE7?pid=Api&P=0&h=180" },
  { title: "Binary Search Trees", users: "3K+",Imgsrc:"" },
  { title: "Linked Lists vs Arrays", users: "2K+",Imgsrc:""},
  // Add more objects for more cards
];

const TrendingSlider = () => (
  <div style={{ padding: "28px 0 24px 10px", fontFamily: "sans-serif" }}>
    <h3
      style={{
        fontWeight: 700,
        fontSize: 25,
        color: "black",
        marginBottom: 30,
      }}
    >
      Trending
    </h3>
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: 15,
        paddingBottom: 8,
      }}
    >
      {trendingData.map((item, idx) => (
        <div
          key={idx}
          style={{
            flex: "0 0 230px",
            background: "#fff",
            borderRadius: "14px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            padding: "14px 18px 14px 18px",
            border: "1px solid #ececec",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontWeight: 600,
              fontSize: 15,
              marginBottom: 14,
              alignSelf: "flex-start",
            }}
          >
            {item.title}
          </div>
          <img src={item.Imgsrc}
            style={{
              width: 167,
              height: 146,
              background: "#ddd",
              borderRadius: 10,
              marginBottom: 18,
              backgroundSize:"cover",
              backgroundPosition:"center"
            }}
          />
          <div
            style={{
              display: "flex",
              gap: 12,
              width: "100%",
              alignItems: "center",
            }}
          >
            <div
              style={{
                flex: "0 0 auto",
                background: "#e2f2fa",
                color: "#009ee7",
                fontWeight: 700,
                fontSize: 13,
                borderRadius: "16px",
                padding: "6px 18px",
                marginRight: "auto",
              }}
            >
              {item.users}
            </div>
            <button
              style={{
                flex: "0 0 auto",
                background: "#009ee7",
                color: "#fff",
                borderRadius: "16px",
                border: "none",
                //   padding: "6px 24px",
                height: 22,
                width: 80,
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Join
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default TrendingSlider;
