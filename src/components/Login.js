import React, { useState, useEffect } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useLanguage } from "../context/LanguageContext";

const styles = {
  root: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "#3aa227ff",
    zIndex: -1
  },
  wrapper: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflow: "hidden"
  },
  container: {
    display: "flex",
    width: "75vw",
    maxWidth: 1300,
    justifyContent: "center",
    alignItems: "center",
    gap: 60,
    // Responsive for stacking on small screens
    flexWrap: "wrap"
  },
  left: {
    flex: "0 1 540px",
    minWidth: 360,
    marginRight: 40,
    textAlign: "left"
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: 700,
    color: "#fff",
    margin: 0,
    letterSpacing: 1,
    wordBreak: "break-word",
    whiteSpace: "normal", // allow wrapping
    lineHeight: 1.17
  },
  subtitle: {
    fontSize: "1.14rem",
    color: "#000000ff",
    margin: "22px 0 0 0",
    fontWeight: 520,
    whiteSpace: "normal", // allow wrapping
    wordBreak: "break-word",
    maxWidth: 490,
    lineHeight: 1.25
  },
    right: {
    minWidth: 350,
    maxWidth: 500,
    background: "#fff",
    boxShadow: "0 6px 28px rgba(0,0,0,0.13)",
    borderRadius: 12,
    padding: "36px 34px 30px 34px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "13px 14px",
    fontSize: "1rem",
    border: "1px solid #ccd0d5",
    borderRadius: 7,
    marginBottom: 15,
    background: "#f7f7f7"
  },
  languageselectBtn: {
    width: "100%",
    background: "#3aa227ff",
    color: "#fff",
    border: "none",
    padding: "14px 0",
    borderRadius: 7,
    fontWeight: 700,
    fontSize: "1.2rem",
    cursor: "pointer",
    marginBottom: 12,
    marginTop: 6,
    boxShadow: "0 2px 7px rgba(0,0,0,0.07)",
  },
  forgot: {
    color: "#000000ff",
    fontSize: "1rem",
    textDecoration: "underline",
    background: "none",
    border: "none",
    cursor: "pointer",
    marginBottom: 20,
  },
  divider: {
    width: "100%",
    height: "1.5px",
    background: "#e2e2ea",
    margin: "14px 0",
    borderRadius: 2
  },
  newAccount: {
    width: "100%",
    background: "#3aa227ff",
    color: "#fff",
    border: "none",
    padding: "12px 0",
    borderRadius: 7,
    fontWeight: 700,
    fontSize: "1.1rem",
    cursor: "pointer",
    marginBottom: 4,
    textAlign: "center",
    textDecoration: "none"
  },
  pageLink: {
    position: "fixed",
    bottom: 24,
    right: 50,
    fontSize: "1rem",
    color: "#203030",
    textAlign: "center"
  }
};

// Add responsive styling for < 900px
const responsiveStyle = `
@media (max-width: 990px) {
  .custom-languageselect-container {
    flex-direction: column !important;
    align-items: center !important;
    gap: 32px !important;
    width: 97vw !important;
  }
  .custom-languageselect-info {
    align-items: center !important;
    margin-bottom: 0 !important;
    text-align: center !important;
  }
}
`;

export default function Login({ setLoggedIn }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { translate } = useLanguage();

  // Translated UI text
  const [ui, setUi] = useState({
    languageselect: "Login",
    email: "Email or phone number",
    password: "Password",
    forgot: "Forgot password?",
    createAccount: "Create new account",
    title: "Smart Uzhavan",
    subtitle: "AI-Based Crop Disease Prediction and Management System"
  });

  useEffect(() => {
    async function fetchTranslations() {
      setUi({
        languageselect: await translate("Login"),
        email: await translate("Email or phone number"),
        password: await translate("Password"),
        forgot: await translate("Forgot password?"),
        createAccount: await translate("Create new account"),
        title: await translate("Smart Uzhavan"),
        subtitle: await translate("AI-Based Crop Disease Prediction and Management System"),
      });
    }
    fetchTranslations();
  }, [translate]);

  async function handlelanguageselect(e) {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      setLoggedIn(true);
      navigate("/home");
    } catch (err) {
      setError("languageselect failed: " + err.message);
    }
  }

  return (
    <>
      {/* Responsive style injected */}
      <style>{responsiveStyle}</style>
      <div style={styles.root} />
      <div style={styles.wrapper}>
        <div className="custom-languageselect-container" style={styles.container}>
          <div className="custom-languageselect-info" style={styles.left}>
            <h1 style={styles.title}>{ui.title}</h1>
            <div style={styles.subtitle}>{ui.subtitle}</div>
          </div>
          <form style={styles.right} onSubmit={handlelanguageselect}>
            <h2 style={{ color: "#000000ff", fontWeight: 600, marginBottom: 18 }}>{ui.languageselect}</h2>
            <input
              type="text"
              placeholder={ui.email}
              style={styles.input}
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder={ui.password}
              style={styles.input}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
            {error && (
              <div style={{
                color: "red",
                marginBottom: 10,
                marginTop: -10,
                width: "100%",
                textAlign: "center"
              }}>
                {error}
              </div>
            )}
            <button style={styles.languageselectBtn} type="submit">{ui.languageselect}</button>
            <button
              type="button"
              style={styles.forgot}
              onClick={() => navigate("/security-questions")}
            >
              {ui.forgot}
            </button>
            <div style={styles.divider}></div>
            <button
              type="button"
              style={styles.newAccount}
              onClick={() => navigate("/register")}
            >
              {ui.createAccount}
            </button>
          </form>
        </div>
      </div>
      <div style={styles.pageLink}></div>
    </>
  );
}
