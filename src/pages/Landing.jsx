import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Landing() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div style={container}>
      {/* Simple Animated Background - Just the orbs */}
      <div style={animatedBackground}>
        <div style={gradientOrb1}></div>
        <div style={gradientOrb2}></div>
        <div style={gradientOrb3}></div>
      </div>

      {/* Subtle Floating Stars - Just moving slowly */}
      <div style={particles}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              ...particle,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatStar ${8 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              opacity: 0.1,
            }}
          />
        ))}
      </div>

      {/* Navigation Bar */}
      <div style={navbar}>
        <div style={logo}>CODO</div>
        <div>
          {/* LOGIN BUTTON WITH HOVER EFFECT */}
          <button 
            style={loginBtn} 
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.target.style.color = "#60a5fa";
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "white";
              e.target.style.transform = "scale(1)";
            }}
          >
            Login
          </button>
          
          {/* SIGN UP BUTTON WITH HOVER EFFECT */}
          <button 
            style={signupBtn} 
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.target.style.background = "#3b82f6";
              e.target.style.transform = "scale(1.1)";
              e.target.style.boxShadow = "0 10px 20px -5px #2563eb";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#2563eb";
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Main Hero Section */}
      <div style={heroSection}>
        <h1 style={title}>
          Your Intelligent AI <span style={highlight}>Companion</span>
        </h1>
        
        <p style={subtitle}>
          Meet CODO - your 24/7 AI assistant ready to answer questions, 
          help with coding, brainstorm ideas, or just chat. 
          Powered by advanced AI to make your life easier.
        </p>

        {/* Buttons */}
        <div style={buttonGroup}>
          <button 
            style={primaryBtn}
            onClick={() => navigate("/chat")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 20px 30px -10px #2563eb";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            Start Chatting Free →
          </button>
          <button 
            style={secondaryBtn}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255,255,255,0.1)";
            }}
          >
            Watch Demo
          </button>
        </div>

        {/* Feature Cards - Perfectly Aligned */}
        <div style={featuresGrid}>
          {/* Card 1 */}
          <div 
            style={{
              ...featureCard,
              transform: hoveredCard === 1 ? "translateY(-15px)" : "translateY(0)",
              borderColor: hoveredCard === 1 ? "#2563eb" : "rgba(255,255,255,0.1)",
              boxShadow: hoveredCard === 1 ? "0 20px 30px -10px rgba(37,99,235,0.3)" : "none",
            }}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={{ 
              ...cardIcon,
              animation: hoveredCard === 1 ? "bounce 0.5s ease" : "none",
            }}>
              ⚡
            </div>
            <h3 style={cardTitle}>Instant Answers</h3>
            <p style={cardText}>Get responses in seconds, not minutes</p>
          </div>

          {/* Card 2 */}
          <div 
            style={{
              ...featureCard,
              transform: hoveredCard === 2 ? "translateY(-15px)" : "translateY(0)",
              borderColor: hoveredCard === 2 ? "#2563eb" : "rgba(255,255,255,0.1)",
              boxShadow: hoveredCard === 2 ? "0 20px 30px -10px rgba(37,99,235,0.3)" : "none",
            }}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={{ 
              ...cardIcon,
              animation: hoveredCard === 2 ? "bounce 0.5s ease" : "none",
            }}>
              💬
            </div>
            <h3 style={cardTitle}>24/7 Available</h3>
            <p style={cardText}>Always here when you need help</p>
          </div>

          {/* Card 3 */}
          <div 
            style={{
              ...featureCard,
              transform: hoveredCard === 3 ? "translateY(-15px)" : "translateY(0)",
              borderColor: hoveredCard === 3 ? "#2563eb" : "rgba(255,255,255,0.1)",
              boxShadow: hoveredCard === 3 ? "0 20px 30px -10px rgba(37,99,235,0.3)" : "none",
            }}
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={{ 
              ...cardIcon,
              animation: hoveredCard === 3 ? "bounce 0.5s ease" : "none",
            }}>
              🔒
            </div>
            <h3 style={cardTitle}>Private & Secure</h3>
            <p style={cardText}>Your conversations stay private</p>
          </div>

          {/* Card 4 */}
          <div 
            style={{
              ...featureCard,
              transform: hoveredCard === 4 ? "translateY(-15px)" : "translateY(0)",
              borderColor: hoveredCard === 4 ? "#2563eb" : "rgba(255,255,255,0.1)",
              boxShadow: hoveredCard === 4 ? "0 20px 30px -10px rgba(37,99,235,0.3)" : "none",
            }}
            onMouseEnter={() => setHoveredCard(4)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={{ 
              ...cardIcon,
              animation: hoveredCard === 4 ? "bounce 0.5s ease" : "none",
            }}>
              🌍
            </div>
            <h3 style={cardTitle}>Multi-language</h3>
            <p style={cardText}>Speaks your language fluently</p>
          </div>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style>
        {`
          @keyframes floatStar {
            0% {
              transform: translateY(0) translateX(0);
              opacity: 0;
            }
            10% {
              opacity: 0.2;
            }
            90% {
              opacity: 0.2;
            }
            100% {
              transform: translateY(-100vh) translateX(50px);
              opacity: 0;
            }
          }

          @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(20px, -20px) rotate(120deg); }
            66% { transform: translate(-20px, 20px) rotate(240deg); }
            100% { transform: translate(0, 0) rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(1.1); }
          }

          @keyframes bounce {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(10deg); }
            75% { transform: rotate(-10deg); }
          }
        `}
      </style>
    </div>
  );
}

// Styles
const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "white",
  fontFamily: "Poppins, sans-serif",
  position: "relative",
  overflow: "hidden",
};

const animatedBackground = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 0,
};

const gradientOrb1 = {
  position: "absolute",
  top: "-10%",
  left: "-10%",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, rgba(37,99,235,0) 70%)",
  borderRadius: "50%",
  animation: "float 20s infinite",
  filter: "blur(50px)",
};

const gradientOrb2 = {
  position: "absolute",
  bottom: "-10%",
  right: "-10%",
  width: "600px",
  height: "600px",
  background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, rgba(124,58,237,0) 70%)",
  borderRadius: "50%",
  animation: "float 25s infinite reverse",
  filter: "blur(60px)",
};

const gradientOrb3 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "800px",
  height: "800px",
  background: "radial-gradient(circle, rgba(6,182,212,0.1) 0%, rgba(6,182,212,0) 70%)",
  borderRadius: "50%",
  animation: "pulse 10s infinite",
  filter: "blur(80px)",
};

const particles = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  pointerEvents: "none",
  zIndex: 1,
};

const particle = {
  position: "absolute",
  background: "white",
  borderRadius: "50%",
  pointerEvents: "none",
};

const navbar = {
  position: "relative",
  zIndex: 10,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "20px 40px",
  borderBottom: "1px solid rgba(255,255,255,0.1)",
  backdropFilter: "blur(10px)",
};

const logo = {
  fontSize: "28px",
  fontWeight: "bold",
  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  cursor: "pointer",
};

const loginBtn = {
  background: "transparent",
  color: "white",
  border: "none",
  padding: "8px 16px",
  marginRight: "10px",
  cursor: "pointer",
  fontSize: "16px",
  transition: "all 0.3s ease",
};

const signupBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "500",
  transition: "all 0.3s ease",
};

const heroSection = {
  position: "relative",
  zIndex: 10,
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "60px 20px",
  textAlign: "center",
};

const title = {
  fontSize: "52px",
  fontWeight: "700",
  marginBottom: "20px",
  lineHeight: "1.2",
};

const highlight = {
  background: "linear-gradient(135deg, #60a5fa, #c084fc)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitle = {
  fontSize: "18px",
  color: "#94a3b8",
  maxWidth: "700px",
  margin: "0 auto 50px",
  lineHeight: "1.6",
};

const buttonGroup = {
  display: "flex",
  gap: "15px",
  justifyContent: "center",
  marginBottom: "80px",
};

const primaryBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "14px 32px",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "500",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

const secondaryBtn = {
  background: "rgba(255,255,255,0.1)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "14px 32px",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

const featuresGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "25px",
  marginTop: "20px",
};

const featureCard = {
  background: "rgba(255,255,255,0.05)",
  padding: "30px 25px",
  borderRadius: "16px",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.1)",
  textAlign: "left",
  transition: "all 0.3s ease",
  cursor: "pointer",
  width: "100%",
  boxSizing: "border-box",
};

const cardIcon = {
  fontSize: "40px",
  marginBottom: "15px",
};

const cardTitle = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "8px",
  color: "white",
};

const cardText = {
  fontSize: "14px",
  color: "#94a3b8",
  lineHeight: "1.5",
  margin: "0",
};

export default Landing;