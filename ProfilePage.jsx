import React, { useState, useRef } from "react";

const InstagramProfileWithChat = () => {
  const [name, setName] = useState("tech_story_team");
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { user: "bot", text: "Hi! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const [profileImage, setProfileImage] = useState(
    "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/bcc7f860-6be4-438b-93ad-12a10bad967a.png"
  );

  const fileInputRef = useRef(null);

  const followers = 1234;
  const following = 256;
  const posts = 58;
  const achievements = [
    "Top Contributor 2024",
    "Problem Solving Badge",
    "Community Helper",
  ];

  const openSettings = () => {
    setSettingsOpen(true);
    setEditing(true);
    setTempName(name);
  };

  const closeSettings = () => {
    setSettingsOpen(false);
    setEditing(false);
  };

  const saveName = () => {
    if (tempName.trim()) setName(tempName.trim());
    setEditing(false);
    setSettingsOpen(false);
  };

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { user: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((msgs) => [
        ...msgs,
        { user: "bot", text: "Thanks for your message!" },
      ]);
    }, 1000);
  };

  const toggleChat = () => setChatOpen(!chatOpen);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setProfileImage(imgUrl);
    }
  };

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const styles = {
    container: {
      maxWidth: 400,
      margin: "40px auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#262626",
      backgroundColor: "white",
      borderRadius: 12,
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      padding: 20,
      position: "relative",
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 20,
      paddingBottom: 20,
      borderBottom: "1px solid #dbdbdb",
    },
    profileImage: {
      width: 130,
      height: 130,
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #ccc",
    },
    userInfo: {
      flex: 1,
    },
    username: {
      fontSize: 28,
      fontWeight: "bold",
      marginBottom: 8,
    },
    stats: {
      display: "flex",
      gap: 20,
      fontSize: 16,
      marginBottom: 16,
    },
    statItem: {
      cursor: "default",
    },
    bio: {
      fontSize: 15,
      lineHeight: 1.4,
      marginBottom: 20,
    },
    buttonGroupTop: {
      display: "flex",
      gap: 10,
      marginBottom: 20,
    },
    button: {
      width:20 ,
      padding: "10px 10px",
      border: "1px solid #dbdbdb",
      borderRadius: 6,
      backgroundColor: "white",
      fontWeight: "bold",
      color: "#262626",
      cursor: "pointer",
      flex: 1,
    },
    achievementsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      rowGap: 15,
      columnGap: 15,
      marginBottom: 70,
    },
    achievementCard: {
      padding: 12,
      borderRadius: 8,
      border: "1px solid #dbdbdb",
      textAlign: "center",
      backgroundColor: "#fafafa",
      fontSize: 14,
      color: "#555",
      fontWeight: 600,
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      zIndex: 1000,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      backgroundColor: "white",
      borderRadius: 10,
      padding: 30,
      width: 350,
      textAlign: "center",
      boxShadow: "0 4px 15px rgb(0 0 0 / 0.3)",
      position: "relative",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      fontSize: 16,
      borderRadius: 6,
      border: "1.5px solid #ccc",
      marginBottom: 15,
      boxSizing: "border-box",
      fontWeight: "bold",
      textAlign: "center",
      color: "#262626",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "space-between",
    },
    saveButton: {
      backgroundColor: "#3897f0",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: 6,
      cursor: "pointer",
      fontWeight: "bold",
      flex: 1,
      marginRight: 10,
    },
    cancelButton: {
      backgroundColor: "#ddd",
      color: "#262626",
      border: "none",
      padding: "10px 20px",
      borderRadius: 6,
      cursor: "pointer",
      fontWeight: "bold",
      flex: 1,
    },
    chatContainer: {
      position: "fixed",
      bottom: 20,
      right: 20,
      width: 300,
      height: 400,
      backgroundColor: "white",
      borderRadius: 12,
      boxShadow: "0 0 15px rgba(0,0,0,0.3)",
      display: chatOpen ? "flex" : "none",
      flexDirection: "column",
      zIndex: 1500,
    },
    chatHeader: {
      padding: 10,
      backgroundColor: "#3897f0",
      color: "white",
      fontWeight: "bold",
      borderRadius: "12px 12px 0 0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer",
    },
    chatBody: {
      flex: 1,
      padding: 10,
      overflowY: "auto",
      fontSize: 14,
    },
    messageUser: {
      textAlign: "right",
      marginBottom: 10,
    },
    messageBot: {
      textAlign: "left",
      marginBottom: 10,
    },
    chatInputContainer: {
      display: "flex",
      borderTop: "1px solid #eee",
      padding: 10,
    },
    chatInput: {
      flex: 1,
      padding: "8px 12px",
      fontSize: 14,
      borderRadius: 6,
      border: "1px solid #ccc",
      marginRight: 10,
    },
    chatSendBtn: {
      backgroundColor: "#3897f0",
      border: "none",
      borderRadius: 6,
      padding: "8px 12px",
      color: "white",
      cursor: "pointer",
      fontWeight: "bold",
    },
    hiddenFileInput: {
      display: "none",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <img
          src={profileImage}
          alt="Profile"
          style={styles.profileImage}
        />
        <div style={styles.userInfo}>
          <div style={styles.username}>{name}</div>
          <div style={styles.stats}>
            <div style={styles.statItem}>
              <strong>{posts}</strong> posts
            </div>
            <div style={styles.statItem}>
              <strong>{followers}</strong> followers
            </div>
            <div style={styles.statItem}>
              <strong>{following}</strong> following
            </div>
          </div>
          <div style={styles.bio}>
            Tech Story Team - Sharing tech tips, tutorials, and stories.
          </div>

          <div style={styles.buttonGroupTop}>
            <button style={styles.button} onClick={openSettings}>
              Settings
            </button>
            <button style={styles.button} onClick={openFileDialog}>
              Update Profile Image
            </button>
            <button style={styles.button} onClick={() => setChatOpen(!chatOpen)}>
              {chatOpen ? "Close Chat" : "Open Chat"}
            </button>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={styles.hiddenFileInput}
            ref={fileInputRef}
          />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: 15, color: "#262626", fontWeight: "bold" }}>
          Achievements
        </h3>
        <div style={styles.achievementsGrid}>
          {achievements.map((ach, idx) => (
            <div key={idx} style={styles.achievementCard}>
              {ach}
            </div>
          ))}
        </div>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div style={styles.modalOverlay} onClick={closeSettings}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2>Edit Profile Name</h2>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              style={styles.input}
              maxLength={30}
            />
            <div style={styles.buttonGroup}>
              <button onClick={saveName} style={styles.saveButton}>
                Save
              </button>
              <button onClick={closeSettings} style={styles.cancelButton}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simple Chat Box */}
      <div style={styles.chatContainer}>
        <div style={styles.chatHeader} onClick={() => setChatOpen(false)}>
          Chat Bot <span style={{ cursor: "pointer" }}>&times;</span>
        </div>
        <div style={styles.chatBody}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={msg.user === "user" ? styles.messageUser : styles.messageBot}
            >
              <strong>{msg.user === "user" ? "You" : "Bot"}:</strong> {msg.text}
            </div>
          ))}
        </div>
        <div style={styles.chatInputContainer}>
          <input
            type="text"
            style={styles.chatInput}
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button style={styles.chatSendBtn} onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstagramProfileWithChat;
