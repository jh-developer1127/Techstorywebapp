import React from "react";

const leaderboardData = {
  topThree: [
    { rank: 2, name: "person", time: "0:35" },
    { rank: 1, name: "Harsh", time: "0:23" },
    { rank: 3, name: "Prakrati", time: "1:02" },
  ],
  scores: [
    { rank: 4, name: "Anish Das", time: "1:39" },
    { rank: 5, name: "Anish Das", time: "1:42" },
    { rank: 6, name: "Anish Das", time: "1:58" },
    { rank: 7, name: "Anish Das", time: "2:02" },
    { rank: 8, name: "Anish Das", time: "2:15" },
    { rank: 9, name: "Anish Das", time: "2:35" },
    { rank: 10, name: "Anish Das", time: "3:00" },
  ],
};

export default function Leaderboard() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "350px",
        margin: "auto",
      }}
    >
      <h3
        style={{
          margin: "16px 0 8px",
          fontWeight: "bold",
          marginBottom: 20,
          marginTop: 3,
        }}
      >
        Leaderboard
      </h3>
      <div style={{ display: "flex", fontSize: 18, marginBottom: 60 }}>
        <span
          style={{
            marginRight: 30,
            borderBottom: "2px solid #000",
            paddingBottom: 2,
            fontSize: "18px",
          }}
        >
          Weekly
        </span>
        <span
          style={{ color: "#bbb", cursor: "not-allowed", fontSize: "18px" }}
        >
          College
        </span>
      </div>
      <div
        style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}
      >
        <div
          style={{
            flex: 1,
            textAlign: "center",
            padding: 8,
            opacity: 0.9,
            borderRadius: 8,
            border: "1px solid #00000091",
            margin: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <i class="fa-solid fa-trophy" style={{ fontSize: 24 }}></i>
            <p style={{fontSize: 22}}>2nd</p>
          </div>
          <div style={{ fontWeight: "bold", fontSize: 18 }}>
            {leaderboardData.topThree[0].name}
          </div>
          <div style={{ color: "#888" }}>
            {leaderboardData.topThree[0].time}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            padding: 8,
            background: "#009ee7b9",
            color: "#fff",
            border: "1px solid #00000086",
            borderRadius: 8,
            boxShadow: "0 0 7px #b3e5fc",
            margin: 2,
            position: "relative",
            top: "-20px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              
            }}
          >
            <i class="fa-solid fa-trophy" style={{ fontSize: 40 }}></i>
            <p style={{fontSize: 22}}>1st</p>
          </div>
          <div style={{ fontWeight: "bold", fontSize: 16 }}>
            {leaderboardData.topThree[1].name}
          </div>
          <div style={{ color: "#e0f7fa" }}>
            {leaderboardData.topThree[1].time}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            height:150,
            textAlign: "center",
            padding: 8,
            opacity: 0.9,
            borderRadius: 8,
            border: "1px solid #00000091",
            margin: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <i class="fa-solid fa-trophy" style={{ fontSize: 24 }}></i>
            <p style={{fontSize: 22,fontWeight:400}}>3rd</p>
          </div>
          <div style={{ fontWeight: "bold", fontSize: 16 }}>
            {leaderboardData.topThree[2].name}
          </div>
          <div style={{ color: "#888" }}>
            {leaderboardData.topThree[2].time}
          </div>
        </div>
      </div>
      <div style={{ fontWeight: "bold", marginBottom: 30, marginTop: 40,fontSize:22 }}>
        All
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 18,
          background: "#f8f8f8",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <tbody>
          {leaderboardData.scores.map((row) => (
            <tr key={row.rank}>
              <td
                style={{
                  padding: "6px 8px",
                  borderBottom: "1px solid #eee",
                  width: 40,
                  color: "#444",
                }}
              >
                {row.rank}.
              </td>
              <td
                style={{
                  padding: "6px 8px",
                  borderBottom: "1px solid #eee",
                  color: "#444",
                }}
              >
                {row.name}
              </td>
              <td
                style={{
                  padding: "6px 8px",
                  borderBottom: "1px solid #eee",
                  textAlign: "right",
                  color: "#444",
                }}
              >
                {row.time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
