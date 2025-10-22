
import React from "react";
import Home from "./Home";
import Footer from "./Footer";

const users = Array(7).fill({
  name: "Ankit Sharma",
  time: "2 Hours Ago"
});

const styles = {
  container: {
    width: "100%",
    padding: "16px",
    fontFamily: "'Inter', Arial, sans-serif",
    background: "#fff",
    minHeight: "100vh",
    boxSizing: "border-box"
  },
  row: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    marginBottom: "10px",
    padding: "0",
    gap: "12px"
  },
  avatar: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    backgroundColor: "#d8d8d8",
    flexShrink: 0
  },
  info: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0px"
  },
  name: {
    fontSize: "17px",
    fontWeight: 600,
    color: "#161616",
    marginBottom: "2px"
  },
  time: {
    fontSize: "13px",
    color: "#828282"
  },
  ellipsis: {
    fontSize: "32px",
    fontWeight: 500,
    color: "#222",
    marginRight: "4px",
    marginLeft: "auto",
    cursor: "pointer"
  }
};

// Responsive override for demonstration only
const styleSheet = `
@media only screen and (min-width: 0px) and (max-width: 425px) {
  .user-list-container { padding: 16px !important; }
  .user-row { padding: 0 !important; }
  .user-avatar { width: 48px !important; height: 48px !important; }
}
`;

function UserListMobile() {
  return (
    <>
    <Home logo="Tech Story "/>
    <div>
      <style>{styleSheet}</style>
      <div className="user-list-container" style={styles.container}>
        {users.map((user, i) => (
          <div className="user-row" style={styles.row} key={i}>
            <div className="user-avatar" style={styles.avatar}></div>
            <div style={styles.info}>
              <div style={styles.name}>{user.name}</div>
              <div style={styles.time}>{user.time}</div>
            </div>
            <div style={styles.ellipsis}>…</div>
          </div>
        ))}
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default UserListMobile;