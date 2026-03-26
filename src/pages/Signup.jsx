import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [darkMode, setDarkMode] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    setIsLoading(true);
    
    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      // Format name - capitalize first letter of each word
      const formattedName = name.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join(' ');
      
      localStorage.setItem("user", JSON.stringify({
        name: formattedName,
        email: email,
        avatar: formattedName.split(' ').map(n => n[0]).join('')
      }));
      // Redirect to Dashboard
      navigate("/dashboard");
    }, 1000);
  };

  const handleGoogleSignup = () => {
    setIsLoading(true);
    
    // Simulate Google signup
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem("user", JSON.stringify({
        name: "John Doe",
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
          <h2 style={welcomeText}>Create account</h2>
          <p style={subText}>Join CODO today — it's free</p>
        </div>

        {/* Social Signup Buttons */}
        <div style={socialButtons}>
          <button 
            style={socialBtn(darkMode)} 
            onClick={handleGoogleSignup}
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
            <span>{isLoading ? 'Connecting...' : 'Sign up with Google'}</span>
          </button>
          
          <button 
            style={socialBtn(darkMode)} 
            onClick={() => console.log("GitHub signup")}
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
            <span>Sign up with GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div style={divider}>
          <span style={dividerLine}></span>
          <span style={dividerText}>or sign up with email</span>
          <span style={dividerLine}></span>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} style={form}>
          <div style={inputGroup}>
            <label style={label}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              style={input(darkMode, focusedField === 'name')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
              required
            />
          </div>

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
              placeholder="Create a password"
              style={input(darkMode, focusedField === 'password')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={label}>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              style={input(darkMode, focusedField === 'confirmPassword')}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField(null)}
              required
            />
          </div>

          {/* Terms and conditions */}
          <label style={checkboxLabel}>
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              style={checkbox}
              required
            />
            I agree to the Terms of Service and Privacy Policy
          </label>

          {/* Signup Button */}
          <button 
            type="submit" 
            style={signupBtn}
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
            {isLoading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        {/* Login link */}
        <div style={loginSection}>
          <p style={loginText}>
            Already have an account?{" "}
            <button 
              style={loginLink}
              onClick={() => navigate("/login")}
              onMouseEnter={(e) => {
                e.target.style.color = "#3b82f6";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#60a5fa";
              }}
            >
              Sign in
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

// Styles (keep all your existing styles from Signup)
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
  width: "420px",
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

const checkboxLabel = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "13px",
  cursor: "pointer",
  margin: "5px 0",
};

const checkbox = {
  cursor: "pointer",
};

const signupBtn = {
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

const loginSection = {
  marginTop: "25px",
  textAlign: "center",
};

const loginText = {
  fontSize: "14px",
};

const loginLink = {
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

export default Signup;