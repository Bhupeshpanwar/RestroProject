import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
`;

const COLORS = {
  charcoal: "#1C1712",
  charcoal2: "#241D16",
  cream: "#F4ECDD",
  creamDim: "#C9BFAE",
  gold: "#D9A441",
  ember: "#C1443C",
  line: "rgba(244,236,221,0.12)",
};

function Form() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const API_URL = "http://localhost:8080"; // your backend base URL

  // If a token already exists (or Google's OAuth redirect just dropped one
  // in the URL as ?token=...), skip the form and go straight to the home page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      navigate("/home", { replace: true });
      return;
    }

    if (localStorage.getItem("token")) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const endpoint = isLogin ? "login" : "register";
      const res = await fetch(`${API_URL}/api/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      localStorage.setItem("token", data.token);
      navigate("/home");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = () => {
    // Full page redirect — Google needs to own the redirect flow,
    // this can't be done with fetch(). Your backend should finish this
    // flow by redirecting back to e.g. http://localhost:3000/?token=XYZ
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.charcoal,
        color: COLORS.cream,
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{FONT_IMPORT}</style>

      {/* ambient glow, same as home page hero */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at top left, rgba(217,164,65,0.10), transparent 55%), radial-gradient(ellipse at bottom right, rgba(193,68,60,0.10), transparent 55%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ width: "100%", maxWidth: 400, position: "relative" }}>
        {/* Brand mark, same as home page header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 32 }}>
          <span style={{ fontSize: 26 }}>🔥</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22, letterSpacing: 0.3 }}>
              Ember & Ash
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold }}>
              Wood-fired kitchen
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: COLORS.charcoal2,
            border: `1px solid ${COLORS.line}`,
            borderRadius: 16,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: COLORS.gold,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              {isLogin ? "Welcome back" : "New here"}
            </div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 28, margin: 0 }}>
              {isLogin ? "Login" : "Register"}
            </h2>
          </div>

          {error && (
            <div
              style={{
                background: "rgba(193,68,60,0.12)",
                border: `1px solid ${COLORS.ember}`,
                color: COLORS.cream,
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13,
              }}
            >
              {error}
            </div>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px 0",
              background: COLORS.ember,
              color: COLORS.cream,
              border: "none",
              borderRadius: 9,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              marginTop: 4,
            }}
          >
            {isLogin ? "Login" : "Register"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "4px 0" }}>
            <div style={{ flex: 1, height: 1, background: COLORS.line }} />
            <span style={{ fontSize: 11, color: COLORS.creamDim, fontFamily: "'Space Mono', monospace" }}>OR</span>
            <div style={{ flex: 1, height: 1, background: COLORS.line }} />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "11px",
              border: `1px solid ${COLORS.line}`,
              borderRadius: "9px",
              backgroundColor: "transparent",
              color: COLORS.cream,
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              style={{ width: "18px", height: "18px" }}
            />
            Continue with Google
          </button>

          <p
            onClick={() => setIsLogin(!isLogin)}
            style={{
              cursor: "pointer",
              textAlign: "center",
              color: COLORS.gold,
              fontSize: 13,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            {isLogin ? "Need an account? Register" : "Already have an account? Login"}
          </p>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "11px 12px",
  background: COLORS.charcoal,
  border: `1px solid ${COLORS.line}`,
  borderRadius: 8,
  color: COLORS.cream,
  fontSize: 14,
  fontFamily: "'Inter', sans-serif",
  outline: "none",
  boxSizing: "border-box",
};

export default Form;