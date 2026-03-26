import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Chat() {
  const [messages, setMessages] = useState([
    { 
      id: 1,
      text: "Hi I'm CODO. How can I help you today?", 
      sender: "bot",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [activeChat, setActiveChat] = useState('React Help');
  const chatEndRef = useRef(null);
  const attachMenuRef = useRef(null);
  const navigate = useNavigate();

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: "That's interesting. Tell me more.",
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (attachMenuRef.current && !attachMenuRef.current.contains(event.target)) {
        setShowAttachMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  return (
    <div style={mainContainer}>
      {/* Sidebar */}
      <div style={sidebar}>
        <div style={logoContainer}>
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
        </div>

        <button 
          style={newChatBtn}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(37,99,235,0.1)";
            e.currentTarget.style.borderColor = "#2563eb";
            e.currentTarget.style.color = "#60a5fa";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.color = "#94a3b8";
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" strokeLinecap="round"/>
          </svg>
          <span>New chat</span>
        </button>

        <div style={historySection}>
          <div style={historyTitle}>Recent chats</div>
          
          <div 
            style={{
              ...historyItem,
              background: activeChat === 'React Help' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeChat === 'React Help' ? '2px solid #2563eb' : '2px solid transparent',
            }}
            onClick={() => setActiveChat('React Help')}
            onMouseEnter={(e) => {
              if (activeChat !== 'React Help') {
                e.currentTarget.style.background = "rgba(37,99,235,0.05)";
              }
              e.currentTarget.style.borderLeft = "2px solid #2563eb";
            }}
            onMouseLeave={(e) => {
              if (activeChat !== 'React Help') {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderLeft = "2px solid transparent";
              }
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 9l5 5 5-5M12 14V4"/>
            </svg>
            <div style={historyContent}>
              <div style={historyName}>React Help</div>
              <div style={historyPreview}>How do I use useState?...</div>
              <div style={historyTime}>2h ago</div>
            </div>
          </div>

          <div 
            style={{
              ...historyItem,
              background: activeChat === 'AI Ideas' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeChat === 'AI Ideas' ? '2px solid #2563eb' : '2px solid transparent',
            }}
            onClick={() => setActiveChat('AI Ideas')}
            onMouseEnter={(e) => {
              if (activeChat !== 'AI Ideas') {
                e.currentTarget.style.background = "rgba(37,99,235,0.05)";
              }
              e.currentTarget.style.borderLeft = "2px solid #2563eb";
            }}
            onMouseLeave={(e) => {
              if (activeChat !== 'AI Ideas') {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderLeft = "2px solid transparent";
              }
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 9l5 5 5-5M12 14V4"/>
            </svg>
            <div style={historyContent}>
              <div style={historyName}>AI Ideas</div>
              <div style={historyPreview}>Can you suggest some...</div>
              <div style={historyTime}>5h ago</div>
            </div>
          </div>
        </div>

        <div 
          style={userProfile}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(37,99,235,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <div style={userAvatar}>JD</div>
          <div style={userInfo}>
            <div style={userName}>John Doe</div>
            <div style={userEmail}>john.doe@email.com</div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={chatArea}>
        <div style={chatHeader}>
          <div style={headerLeft}>
            <h2 style={chatTitle}>{activeChat}</h2>
            <span style={chatStatus}>● Online</span>
          </div>
          <div style={headerActions}>
            <button 
              style={headerBtn} 
              title="Share"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(37,99,235,0.1)";
                e.currentTarget.style.color = "#60a5fa";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#64748b";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>
              </svg>
            </button>
            <button 
              style={headerBtn} 
              title="Settings"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(37,99,235,0.1)";
                e.currentTarget.style.color = "#60a5fa";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#64748b";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H5.78a1.65 1.65 0 0 0-1.51 1 1.65 1.65 0 0 0 .33 1.82l.07.08A10 10 0 0 0 12 17.66a10 10 0 0 0 6.18-2.58l.07-.08z"/>
              </svg>
            </button>
          </div>
        </div>

        <div style={messagesContainer}>
          {messages.map((msg, index) => {
            const prevMessage = messages[index - 1];
            const isSameSender = prevMessage && prevMessage.sender === msg.sender;
            
            return (
              <div
                key={msg.id}
                style={{
                  ...messageWrapper,
                  justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                  marginTop: isSameSender ? '4px' : '12px',
                }}
              >
                {msg.sender === "bot" && !isSameSender && (
                  <div style={botAvatar}>CODO</div>
                )}
                {msg.sender === "bot" && isSameSender && (
                  <div style={botAvatarPlaceholder}></div>
                )}
                
                <div
                  style={{
                    ...messageBubble,
                    background: msg.sender === "user" ? "#2563eb" : "rgba(255,255,255,0.05)",
                    borderBottomRightRadius: msg.sender === "user" ? "4px" : "20px",
                    borderBottomLeftRadius: msg.sender === "bot" ? "4px" : "20px",
                  }}
                >
                  <div style={messageText}>{msg.text}</div>
                  <div style={messageTime}>{msg.time}</div>
                </div>
                
                {msg.sender === "user" && !isSameSender && (
                  <div style={userAvatarSmall}>JD</div>
                )}
                {msg.sender === "user" && isSameSender && (
                  <div style={userAvatarPlaceholder}></div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div style={typingWrapper}>
              <div style={botAvatar}>CODO</div>
              <div style={typingBubble}>
                <div style={typingDots}>
                  <span style={dot}></span>
                  <span style={dot}></span>
                  <span style={dot}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div style={inputArea}>
          <div style={inputContainer}>
            <div style={attachWrapper} ref={attachMenuRef}>
              <button 
                style={attachBtn} 
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(37,99,235,0.1)";
                  e.currentTarget.style.color = "#60a5fa";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#64748b";
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                </svg>
              </button>
              
              {showAttachMenu && (
                <div style={attachMenu}>
                  <div 
                    style={attachMenuItem}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(37,99,235,0.15)";
                      e.currentTarget.style.color = "#60a5fa";
                      e.currentTarget.style.paddingLeft = "16px";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#e2e8f0";
                      e.currentTarget.style.paddingLeft = "12px";
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                      <polyline points="13 2 13 9 20 9"/>
                    </svg>
                    <span>Upload Document</span>
                  </div>

                  <div 
                    style={attachMenuItem}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(37,99,235,0.15)";
                      e.currentTarget.style.color = "#60a5fa";
                      e.currentTarget.style.paddingLeft = "16px";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#e2e8f0";
                      e.currentTarget.style.paddingLeft = "12px";
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="2.18"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <path d="M21 15l-5-5L7 21"/>
                    </svg>
                    <span>Upload Image</span>
                  </div>
                </div>
              )}
            </div>
            
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Message CODO..."
              style={inputStyle}
            />
            
            <button 
              onClick={sendMessage} 
              style={sendBtn}
              disabled={!inputValue.trim()}
              onMouseEnter={(e) => {
                if (inputValue.trim()) {
                  e.currentTarget.style.background = "rgba(37,99,235,0.1)";
                  e.currentTarget.style.color = "#60a5fa";
                  e.currentTarget.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#2563eb";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */
const mainContainer = {
  display: "flex",
  height: "100vh",
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  background: "#0f172a",
  color: "#e2e8f0",
};

const sidebar = {
  width: "280px",
  background: "rgba(255,255,255,0.02)",
  borderRight: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  flexDirection: "column",
  height: "100vh",
};

const logoContainer = {
  padding: "24px 20px",
};

const logo = {
  fontSize: "22px",
  fontWeight: "500",
  letterSpacing: "0.3px",
  color: "#f1f5f9",
  display: "inline-block",
};

const newChatBtn = {
  margin: "0 16px 20px 16px",
  padding: "10px",
  background: "transparent",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  color: "#94a3b8",
  fontSize: "14px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  transition: "all 0.2s ease",
};

const historySection = {
  flex: 1,
  padding: "0 12px",
  overflowY: "auto",
  scrollbarWidth: "thin",
  scrollbarColor: "#334155 #1e293b",
};

const historyTitle = {
  fontSize: "11px",
  fontWeight: "500",
  color: "#64748b",
  marginBottom: "12px",
  paddingLeft: "8px",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const historyItem = {
  display: "flex",
  alignItems: "flex-start",
  gap: "12px",
  padding: "12px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  marginBottom: "4px",
};

const historyContent = {
  flex: 1,
  overflow: "hidden",
};

const historyName = {
  fontSize: "14px",
  fontWeight: "500",
  marginBottom: "4px",
  color: "#e2e8f0",
};

const historyPreview = {
  fontSize: "12px",
  color: "#64748b",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  marginBottom: "2px",
};

const historyTime = {
  fontSize: "10px",
  color: "#475569",
};

const userProfile = {
  padding: "16px",
  borderTop: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const userAvatar = {
  width: "40px",
  height: "40px",
  background: "rgba(37,99,235,0.1)",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "15px",
  fontWeight: "500",
  color: "#60a5fa",
};

const userInfo = {
  flex: 1,
  overflow: "hidden",
};

const userName = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "4px",
};

const userEmail = {
  fontSize: "12px",
  color: "#64748b",
};

const chatArea = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
};

const chatHeader = {
  padding: "20px 30px",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const headerLeft = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const chatTitle = {
  fontSize: "16px",
  fontWeight: "500",
  color: "#f1f5f9",
};

const chatStatus = {
  fontSize: "12px",
  color: "#22c55e",
};

const headerActions = {
  display: "flex",
  gap: "4px",
};

const headerBtn = {
  background: "transparent",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  color: "#64748b",
  cursor: "pointer",
  transition: "all 0.2s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const messagesContainer = {
  flex: 1,
  padding: "30px",
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  scrollbarWidth: "thin",
  scrollbarColor: "#334155 #1e293b",
};

const messageWrapper = {
  display: "flex",
  alignItems: "flex-end",
  gap: "12px",
};

const botAvatar = {
  width: "38px",
  height: "38px",
  background: "rgba(255,255,255,0.03)",
  borderRadius: "19px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "11px",
  fontWeight: "500",
  color: "#94a3b8",
  flexShrink: 0,
};

const botAvatarPlaceholder = {
  width: "38px",
  height: "38px",
  flexShrink: 0,
};

const userAvatarSmall = {
  width: "38px",
  height: "38px",
  background: "rgba(37,99,235,0.1)",
  borderRadius: "19px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "12px",
  fontWeight: "500",
  color: "#60a5fa",
  flexShrink: 0,
};

const userAvatarPlaceholder = {
  width: "38px",
  height: "38px",
  flexShrink: 0,
};

const messageBubble = {
  padding: "14px 18px",
  borderRadius: "20px",
  maxWidth: "70%",
  fontSize: "14px",
  lineHeight: "1.6",
  borderTopLeftRadius: "20px",
  borderTopRightRadius: "20px",
};

const messageText = {
  marginBottom: "6px",
  color: "#f1f5f9",
  fontSize: "14px",
};

const messageTime = {
  fontSize: "10px",
  color: "#94a3b8",
  textAlign: "right",
};

const typingWrapper = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const typingBubble = {
  padding: "14px 18px",
  background: "rgba(255,255,255,0.03)",
  borderRadius: "20px",
  borderBottomLeftRadius: "4px",
};

const typingDots = {
  display: "flex",
  gap: "6px",
};

const dot = {
  width: "6px",
  height: "6px",
  background: "#64748b",
  borderRadius: "50%",
  animation: "blink 1.4s infinite",
};

const inputArea = {
  padding: "20px 30px",
  borderTop: "1px solid rgba(255,255,255,0.05)",
};

const inputContainer = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  background: "rgba(255,255,255,0.02)",
  border: "1px solid rgba(255,255,255,0.05)",
  borderRadius: "12px",
  padding: "8px 12px",
  position: "relative",
};

const attachWrapper = {
  position: "relative",
};

const attachBtn = {
  background: "transparent",
  border: "none",
  color: "#64748b",
  cursor: "pointer",
  padding: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s ease",
  borderRadius: "6px",
};

const attachMenu = {
  position: "absolute",
  bottom: "100%",
  left: "0",
  marginBottom: "8px",
  background: "#1e293b",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px",
  padding: "6px",
  minWidth: "190px",
  boxShadow: "0 15px 30px -10px rgba(0,0,0,0.5)",
  zIndex: 100,
};

const attachMenuItem = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "10px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "13px",
  color: "#e2e8f0",
  transition: "all 0.2s ease",
};

const inputStyle = {
  flex: 1,
  background: "transparent",
  border: "none",
  outline: "none",
  color: "#f1f5f9",
  fontSize: "14px",
  padding: "10px 0",
  fontFamily: "Inter, sans-serif",
};

const sendBtn = {
  background: "transparent",
  border: "none",
  color: "#2563eb",
  cursor: "pointer",
  padding: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s ease",
  borderRadius: "6px",
};

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  ::-webkit-scrollbar {
    width: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: #1e293b;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #334155;
    border-radius: 3px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #475569;
  }
  
  @keyframes blink {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }
  
  button:hover, .history-item:hover, .user-profile:hover {
    transition: all 0.2s ease;
  }
`;
document.head.appendChild(style);

export default Chat;