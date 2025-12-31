import React, { useRef, useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";  // 👈 added for navigation

const styles = {
  bg: {
    minHeight: "100vh",
    minWidth: "100vw",
    position: "fixed",
    top: 0,
    left: 0,
    background: "#3aa227ff",
    zIndex: -1,
  },
  container: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  chatCard: {
    width: 780,
    maxWidth: "96vw",
    minHeight: 520,
    maxHeight: 720,
    background: "#fff",
    borderRadius: 22,
    boxShadow: "0 6px 40px rgba(34, 197, 94, 0.13)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    position: "relative",
  },
  topRight: {
    position: "absolute",
    top: 14,
    right: 20,
  },
  backBtn: {
    background: "#ffffffff",
    color: "#000000ff",
    border: "none",
    padding: "7px 19px",
    borderRadius: "100px",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "1rem",
    boxShadow: "0 1px 8px rgba(0,0,0,0.10)",
    transition: "0.2s",
  },
  chatHeader: {
    textAlign: "center",
    fontWeight: 700,
    fontSize: "1.35rem",
    padding: "18px 0",
    color: "#068e09",
    borderBottom: "2px solid #e7f7ea",
    letterSpacing: 1.1,
    background: "linear-gradient(to right, #f7fff8, #ffffff)",
  },
  chatWindow: {
    flex: 1,
    padding: "18px 22px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    scrollBehavior: "smooth",
    background: "#ffffff",
  },
  messageWrapper: { display: "flex", width: "100%" },
  message: {
    padding: "12px 17px",
    borderRadius: 16,
    maxWidth: "65%",
    wordBreak: "break-word",
    fontSize: "1.03rem",
    lineHeight: 1.45,
    boxSizing: "border-box",
    whiteSpace: "pre-wrap",
  },
  userMsgWrapper: { justifyContent: "flex-end" },
  botMsgWrapper: { justifyContent: "flex-start" },
  userMsg: {
    background: "#e5ffd8",
    color: "#086743",
    borderTopRightRadius: 8,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 8,
    boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
    marginRight: 8,
  },
  botMsg: {
    background: "#f0f8ff",
    color: "#149d13",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 8,
    boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
    marginLeft: 8,
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "14px 18px",
    borderTop: "1.5px solid #e9f2eb",
    background: "#f9fff8",
  },
  chatInput: {
    flex: 1,
    borderRadius: 12,
    border: "1px solid #c5ffdf",
    fontSize: "1.06rem",
    padding: "12px 14px",
    outline: "none",
    background: "#ffffff",
  },
  sendBtn: {
    background: "#3aa227",
    color: "#fff",
    border: "none",
    fontWeight: 700,
    borderRadius: "10px",
    fontSize: "1.01rem",
    padding: "10px 20px",
    cursor: "pointer",
    transition: "0.18s",
    boxShadow: "0 1px 7px rgba(41,210,55,.09)",
  },
};
export default function LearnFarming() {
  const { translate } = useLanguage();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text:
        "👋 Hi! I am your AI Farm Assistant. How can I help you learn about farming today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef();

  // All UI labels in state for translation
  const [ui, setUi] = useState({
    //back: "Back",
    header: "🤖 Farming Chatbot Assistant",
    placeholder: "Type your farming question...",
    send: "Send",
    botTyping: "Bot is typing...",
    welcome: "👋 Hi! I am your AI Farm Assistant. How can I help you learn about farming today?",
    error: "Sorry, I could not get an answer. Please try again.",
    connection: "Sorry, a connection error occurred."
  });

  // Translate all UI text
  useEffect(() => {
    async function doTranslate() {
      setUi({
        //back: await translate("Back"),
        header: await translate("🤖 Farming Chatbot Assistant"),
        placeholder: await translate("Type your farming question..."),
        send: await translate("Send"),
        botTyping: await translate("Bot is typing..."),
        welcome: await translate("👋 Hi! I am your AI Farm Assistant. How can I help you learn about farming today?"),
        error: await translate("Sorry, I could not get an answer. Please try again."),
        connection: await translate("Sorry, a connection error occurred.")
      });
    }
    doTranslate();
    // eslint-disable-next-line
  }, [translate]);

  // Set translated welcome message
  useEffect(() => {
    setMessages([
      {
        from: "bot",
        text: ui.welcome
      }
    ]);
  }, [ui.welcome]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  // Remove any accidental markdown
  const cleanResponse = (text) => text.replace(/\*\*/g, "");

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages((m) => [...m, { from: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await resp.json();
      const botMsg = data && data.reply
        ? cleanResponse(data.reply)
        : ui.error;

      setMessages((m) => [...m, { from: "bot", text: botMsg }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { from: "bot", text: ui.connection }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={styles.bg}></div>
      <div style={styles.container}>
        <div style={styles.chatCard}>
          <div style={styles.topRight}>
            <button
              style={styles.backBtn}
              onClick={() => navigate("/home")}
            >
              <span role="img" aria-label="back">🔙</span> {ui.back}
            </button>
          </div>

          <div style={styles.chatHeader}>{ui.header}</div>

          <div style={styles.chatWindow} ref={chatRef}>
            {messages.map((msg, i) => {
              const isUser = msg.from === "user";
              return (
                <div
                  key={i}
                  style={{
                    ...styles.messageWrapper,
                    ...(isUser
                      ? styles.userMsgWrapper
                      : styles.botMsgWrapper),
                  }}
                >
                  <div
                    style={{
                      ...styles.message,
                      ...(isUser ? styles.userMsg : styles.botMsg),
                      alignSelf: isUser ? "flex-end" : "flex-start",
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            {loading && (
              <div
                style={{
                  ...styles.messageWrapper,
                  ...styles.botMsgWrapper,
                }}
              >
                <div style={{ ...styles.message, ...styles.botMsg }}>
                  <i>{ui.botTyping}</i>
                </div>
              </div>
            )}
          </div>

          <form style={styles.inputRow} onSubmit={handleSendMessage}>
            <input
              style={styles.chatInput}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ui.placeholder}
              disabled={loading}
            />
            <button
              style={styles.sendBtn}
              type="submit"
              disabled={loading || !input.trim()}
            >
              {ui.send}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
