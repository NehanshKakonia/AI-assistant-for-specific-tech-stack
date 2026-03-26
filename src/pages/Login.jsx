import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [darkMode, setDarkMode] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      // Extract name from email (part before @)
      const userName = email.split('@')[0];
      // Capitalize first letter
      const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);
      
      // Store user info in localStorage
      localStorage.setItem("user", JSON.stringify({
        name: formattedName,
        email: email,
        avatar: formattedName.charAt(0)
      }));
      
      // Redirect to Dashboard
      navigate("/dashboard");
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Simulate Google login
    setTimeout(() => {
      setIsLoading(false);
      // Mock Google user data
      const googleName = "John";
      localStorage.setItem("user", JSON.stringify({
        name: googleName,
        email: "john.doe@gmail.com",
        avatar: "JD"
      }));
      navigate("/dashboard");
    }, 1000);
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <div style={container(darkMode)}>
      <div style={card(darkMode)}>
        
        {/* Logo and Title */}
        <div style={logoSection}>
          <div 
            style={logo}
            onClick={handleLogoClick}
            onMouseEnter={(e) => {
              e.currentTarget.style.cursor = 'pointer';
              e.currentTarget.style.opacity = '0.8';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
          >
            CODO.
          </div>
          <h2 style={welcomeText}>Welcome back</h2>
          <p style={subText}>Please enter your details to sign in</p>
        </div>

        {/* Social Login Buttons */}
        <div style={socialButtons}>
          <button 
            style={socialBtn(darkMode)} 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.background = darkMode ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)";
                e.target.style.transform = "translateY(-2px)";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <span style={socialIcon}>
              {isLoading ? '⏳' : 'G'}
            </span>
            <span>{isLoading ? 'Connecting...' : 'Continue with Google'}</span>
          </button>
          
          <button 
            style={socialBtn(darkMode)} 
            onClick={() => console.log("GitHub login")}
            disabled={isLoading}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.background = darkMode ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)";
                e.target.style.transform = "translateY(-2px)";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <span style={socialIcon}>⌨️</span>
            <span>Continue with GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div style={divider}>
          <span style={dividerLine}></span>
          <span style={dividerText}>or continue with email</span>
          <span style={dividerLine}></span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} style={form}>
          <div style={inputGroup}>
            <label style={label}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              style={input(darkMode, focusedField === 'email')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              style={input(darkMode, focusedField === 'password')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              required
            />
          </div>

          {/* Remember me & Forgot password */}
          <div style={row}>
            <label style={checkboxLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={checkbox}
              />
              Remember me
            </label>
            <button 
              type="button" 
              style={forgotBtn}
              onClick={() => alert("Password reset would be sent to your email")}
              onMouseEnter={(e) => {
                e.target.style.color = "#3b82f6";
                e.target.style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#60a5fa";
                e.target.style.textDecoration = "none";
              }}
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            style={loginBtn}
            disabled={isLoading}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.background = "#3b82f6";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 10px 25px -5px #2563eb";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#2563eb";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Sign up link */}
        <div style={signupSection}>
          <p style={signupText}>
            Don't have an account?{" "}
            <button 
              style={signupLink}
              onClick={() => navigate("/signup")}
              onMouseEnter={(e) => {
                e.target.style.color = "#3b82f6";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#60a5fa";
              }}
            >
              Sign up
            </button>
          </p>
        </div>

        {/* Toggle Theme */}
        <div style={themeToggle}>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={themeBtn}
            onMouseEnter={(e) => {
              e.target.style.opacity = "1";
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = "0.7";
            }}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"} Mode
          </button>
        </div>
      </div>
    </div>
  );
}

// Styles (keep all your existing styles)
const container = (darkMode) => ({
  minHeight: "100vh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: darkMode
    ? "linear-gradient(135deg, #0f172a, #1e293b)"
    : "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
  fontFamily: "Poppins, sans-serif",
  transition: "all 0.4s ease",
  padding: "20px",
  boxSizing: "border-box",
});

const card = (darkMode) => ({
  width: "400px",
  padding: "40px",
  borderRadius: "24px",
  background: darkMode
    ? "rgba(30,41,59,0.8)"
    : "rgba(255,255,255,0.9)",
  backdropFilter: "blur(12px)",
  boxShadow: darkMode
    ? "0 25px 50px -12px rgba(0,0,0,0.5)"
    : "0 25px 50px -12px rgba(0,0,0,0.25)",
  color: darkMode ? "white" : "#0f172a",
  transition: "all 0.4s ease",
});

const logoSection = {
  textAlign: "center",
  marginBottom: "30px",
};

const logo = {
  fontSize: "32px",
  fontWeight: "bold",
  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "10px",
  display: "inline-block",
};

const welcomeText = {
  fontSize: "24px",
  fontWeight: "600",
  marginBottom: "5px",
};

const subText = {
  fontSize: "14px",
  opacity: 0.7,
};

const socialButtons = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
};

const socialBtn = (darkMode) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "10px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.1)",
  background: darkMode
    ? "rgba(255,255,255,0.05)"
    : "rgba(0,0,0,0.02)",
  color: darkMode ? "white" : "#0f172a",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500",
  transition: "all 0.2s ease",
});

const socialIcon = {
  fontSize: "18px",
};

const divider = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "20px",
};

const dividerLine = {
  flex: 1,
  height: "1px",
  background: "rgba(255,255,255,0.1)",
};

const dividerText = {
  fontSize: "12px",
  opacity: 0.5,
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const inputGroup = {
  display: "flex",
  flexDirection: "column",
  gap: "5px",
};

const label = {
  fontSize: "14px",
  fontWeight: "500",
  marginLeft: "5px",
};

const input = (darkMode, isFocused) => ({
  padding: "12px 15px",
  borderRadius: "12px",
  border: isFocused 
    ? "2px solid #3b82f6" 
    : "1px solid rgba(255,255,255,0.1)",
  background: darkMode
    ? "rgba(0,0,0,0.2)"
    : "rgba(0,0,0,0.02)",
  color: darkMode ? "white" : "#0f172a",
  fontSize: "14px",
  outline: "none",
  transition: "all 0.2s ease",
  boxShadow: isFocused 
    ? "0 0 0 3px rgba(59,130,246,0.1)" 
    : "none",
});

const row = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  margin: "5px 0",
};

const checkboxLabel = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  fontSize: "14px",
  cursor: "pointer",
};

const checkbox = {
  cursor: "pointer",
};

const forgotBtn = {
  background: "none",
  border: "none",
  color: "#60a5fa",
  fontSize: "14px",
  cursor: "pointer",
  textDecoration: "none",
  transition: "all 0.2s ease",
};

const loginBtn = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.2s ease",
  marginTop: "10px",
};

const signupSection = {
  marginTop: "25px",
  textAlign: "center",
};

const signupText = {
  fontSize: "14px",
};

const signupLink = {
  background: "none",
  border: "none",
  color: "#60a5fa",
  fontWeight: "600",
  cursor: "pointer",
  fontSize: "14px",
  textDecoration: "underline",
  transition: "all 0.2s ease",
};

const themeToggle = {
  marginTop: "20px",
  textAlign: "center",
};

const themeBtn = {
  background: "none",
  border: "none",
  color: "#60a5fa",
  cursor: "pointer",
  fontSize: "14px",
  opacity: 0.7,
  transition: "all 0.2s ease",
};

export default Login;