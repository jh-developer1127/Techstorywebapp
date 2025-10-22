import React from "react";

const groups = [
  { title: "Tree structure vs Arrays", posts: "15 New Posts" ,ProfileImg:"https://images.pexels.com/photos/678783/pexels-photo-678783.jpeg?cs=srgb&dl=pexels-labudabi-678783.jpg&fm=jpg" },
  { title: "Binary Search vs Linear Search", posts: "15 New Posts" ,ProfileImg:""},
  { title: "When to use SQL ?", posts: "15 New Posts" ,ProfileImg:""},
  { title: "When to use SQL ?", posts: "15 New Posts" ,ProfileImg:""}
];

const styles = {
  container: {
    width: "100%",
    padding: "20px",
    fontFamily: "'Inter', Arial, sans-serif",
    background: "#fff",
    marginBottom:"60px",
    boxSizing: "border-box"
  },
  header: {
    fontSize: "20px",
    fontWeight: 700,
    marginBottom: "16px"
  },
  groupCard: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    background: "#fafafb",
    border: "1px solid #ececec",
    borderRadius: "14px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
    marginBottom: "15px",
    padding: "14px 12px",
    gap: "16px"
  },
  groupImg: {
    width: "48px",
    height: "48px",
    borderRadius: "10px",
    backgroundColor: "#e0e0e0",
    flexShrink: 0
  },
  groupInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "2px"
  },
  groupTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#2e2e2e",
    marginBottom: "2px"
  },
  groupPosts: {
    fontSize: "13px",
    color: "#828282"
  },
  // Responsive
  '@media only screen and (max-width: 425px)': {
    container: {
      padding: "10px"
    },
    groupCard: {
      padding: "12px 8px"
    }
  }
};

// Simple CSS override for demo; use a separate CSS file or a library like styled-components for production.
const styleSheet = `
@media only screen and (min-width:0px) and (max-width: 425px) {
  .groups-container { padding: 16px !important; }
  .group-card { padding: 14px 12px !important; }
}
`;

function MyGroupsMobile() {
  return (
    <div>
      <style>{styleSheet}</style>
      <div className="groups-container" style={styles.container}>
        <div style={styles.header}>My Groups</div>
        {groups.map((group, i) => (
          <div className="group-card" style={styles.groupCard} key={i}>
            <img src={group.ProfileImg} style={styles.groupImg}></img>
            <div style={styles.groupInfo}>
              <div style={styles.groupTitle}>{group.title}</div>
              <div style={styles.groupPosts}>{group.posts}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyGroupsMobile;