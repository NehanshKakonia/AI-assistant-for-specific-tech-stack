import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@email.com",
    avatar: "JD",
    joinDate: "March 2024",
    chatsCount: 24,
    connections: 8
  });
  
  const navigate = useNavigate();

  // Load user data from localStorage on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate('/');
  };

  return (
    <div style={container}>
      {/* Sidebar Navigation */}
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

        <div style={navItems}>
          {/* Dashboard Home Option */}
          <div 
            style={{
              ...navItem,
              background: activeTab === 'dashboard' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeTab === 'dashboard' ? '3px solid #2563eb' : '3px solid transparent',
            }}
            onClick={() => setActiveTab('dashboard')}
            onMouseEnter={(e) => {
              if (activeTab !== 'dashboard') {
                e.currentTarget.style.background = 'rgba(37,99,235,0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'dashboard') {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span style={navText}>Dashboard</span>
          </div>

          {/* Chat Option - Navigates to Chat */}
          <div 
            style={navItem}
            onClick={() => navigate('/chat')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
              e.currentTarget.style.color = '#60a5fa';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#94a3b8';
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span style={navText}>Chat</span>
          </div>

          {/* Connect Option */}
          <div 
            style={{
              ...navItem,
              background: activeTab === 'connect' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeTab === 'connect' ? '3px solid #2563eb' : '3px solid transparent',
            }}
            onClick={() => setActiveTab('connect')}
            onMouseEnter={(e) => {
              if (activeTab !== 'connect') {
                e.currentTarget.style.background = 'rgba(37,99,235,0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'connect') {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span style={navText}>Connect</span>
          </div>

          {/* Learn Option */}
          <div 
            style={{
              ...navItem,
              background: activeTab === 'learn' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeTab === 'learn' ? '3px solid #2563eb' : '3px solid transparent',
            }}
            onClick={() => setActiveTab('learn')}
            onMouseEnter={(e) => {
              if (activeTab !== 'learn') {
                e.currentTarget.style.background = 'rgba(37,99,235,0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'learn') {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
            </svg>
            <span style={navText}>Learn</span>
          </div>

          {/* Settings Option */}
          <div 
            style={{
              ...navItem,
              background: activeTab === 'settings' ? 'rgba(37,99,235,0.15)' : 'transparent',
              borderLeft: activeTab === 'settings' ? '3px solid #2563eb' : '3px solid transparent',
            }}
            onClick={() => setActiveTab('settings')}
            onMouseEnter={(e) => {
              if (activeTab !== 'settings') {
                e.currentTarget.style.background = 'rgba(37,99,235,0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'settings') {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H5.78a1.65 1.65 0 0 0-1.51 1 1.65 1.65 0 0 0 .33 1.82l.07.08A10 10 0 0 0 12 17.66a10 10 0 0 0 6.18-2.58l.07-.08z"/>
            </svg>
            <span style={navText}>Settings</span>
          </div>
        </div>

        {/* User Profile at Bottom */}
        <div 
          style={userProfileBottom}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(37,99,235,0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <div style={userAvatar}>{user.avatar || user.name.charAt(0)}</div>
          <div style={userInfo}>
            <div style={userName}>{user.name}</div>
            <div style={userEmail}>{user.email}</div>
          </div>
          <button 
            onClick={handleLogout}
            style={logoutBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
              e.currentTarget.style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#64748b';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={mainContent}>
        {/* Header */}
        <div style={header}>
          <h1 style={pageTitle}>
            {activeTab === 'dashboard' && `Welcome Back, ${user.name.split(' ')[0]}!`}
            {activeTab === 'connect' && 'Connect with Community'}
            {activeTab === 'learn' && 'Learning Resources'}
            {activeTab === 'settings' && 'Account Settings'}
          </h1>
          <div style={headerRight}>
            <span style={date}>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Dynamic Content Based on Active Tab */}
        <div style={contentArea}>
          <div style={contentWrapper}>
            {activeTab === 'dashboard' && (
              <div>
                {/* Stats Cards */}
                <div style={statsGrid}>
                  <div style={statCard}>
                    <div style={statNumber}>{user.chatsCount}</div>
                    <div style={statLabel}>Total Chats</div>
                  </div>
                  <div style={statCard}>
                    <div style={statNumber}>{user.connections}</div>
                    <div style={statLabel}>Connections</div>
                  </div>
                  <div style={statCard}>
                    <div style={statNumber}>3</div>
                    <div style={statLabel}>Active Courses</div>
                  </div>
                </div>

                {/* Quick Actions */}
                <h2 style={sectionTitle}>Quick Actions</h2>
                <div style={quickActions}>
                  <div 
                    style={actionCard} 
                    onClick={() => navigate('/chat')}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={actionIcon}>💬</div>
                    <div style={actionTitle}>Start New Chat</div>
                    <div style={actionDesc}>Ask CODO anything</div>
                  </div>
                  <div 
                    style={actionCard} 
                    onClick={() => setActiveTab('connect')}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={actionIcon}>👥</div>
                    <div style={actionTitle}>Find Connections</div>
                    <div style={actionDesc}>Meet like-minded people</div>
                  </div>
                  <div 
                    style={actionCard} 
                    onClick={() => setActiveTab('learn')}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={actionIcon}>📚</div>
                    <div style={actionTitle}>Continue Learning</div>
                    <div style={actionDesc}>Pick up where you left off</div>
                  </div>
                </div>

                {/* Recent Activity */}
                <h2 style={sectionTitle}>Recent Activity</h2>
                <div style={activityList}>
                  <div style={activityItem}>
                    <span style={activityIcon}>💬</span>
                    <div style={activityContent}>
                      <div style={activityText}>Chatted about React hooks</div>
                      <div style={activityTime}>2 hours ago</div>
                    </div>
                  </div>
                  <div style={activityItem}>
                    <span style={activityIcon}>👥</span>
                    <div style={activityContent}>
                      <div style={activityText}>Connected with Sarah Chen</div>
                      <div style={activityTime}>Yesterday</div>
                    </div>
                  </div>
                  <div style={activityItem}>
                    <span style={activityIcon}>📚</span>
                    <div style={activityContent}>
                      <div style={activityText}>Completed "AI Basics" module</div>
                      <div style={activityTime}>2 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'connect' && (
              <div>
                <h2 style={sectionTitle}>Connect with Others</h2>
                
                <div style={connectOptions}>
                  <div 
                    style={connectCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={connectIcon}>👥</div>
                    <div style={connectTitle}>Find Friends</div>
                    <div style={connectDesc}>Connect with people who share your interests</div>
                  </div>
                  <div 
                    style={connectCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={connectIcon}>💬</div>
                    <div style={connectTitle}>Community Chat</div>
                    <div style={connectDesc}>Join group discussions and conversations</div>
                  </div>
                  <div 
                    style={connectCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={connectIcon}>🤝</div>
                    <div style={connectTitle}>Mentorship</div>
                    <div style={connectDesc}>Find mentors or become one</div>
                  </div>
                </div>

                <h2 style={sectionTitle}>Suggested Connections</h2>
                <div style={suggestedList}>
                  <div style={suggestedItem}>
                    <div style={suggestedAvatar}>AJ</div>
                    <div style={suggestedInfo}>
                      <div style={suggestedName}>Alex Johnson</div>
                      <div style={suggestedBio}>AI enthusiast · React developer</div>
                    </div>
                    <button 
                      style={connectBtn}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#2563eb';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#60a5fa';
                      }}
                    >
                      Connect
                    </button>
                  </div>
                  <div style={suggestedItem}>
                    <div style={suggestedAvatar}>MK</div>
                    <div style={suggestedInfo}>
                      <div style={suggestedName}>Maria Khan</div>
                      <div style={suggestedBio}>UX designer · Learning AI</div>
                    </div>
                    <button 
                      style={connectBtn}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#2563eb';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#60a5fa';
                      }}
                    >
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'learn' && (
              <div>
                <h2 style={sectionTitle}>Learning Paths</h2>
                
                <div style={learnGrid}>
                  <div 
                    style={learnCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={learnBadge}>AI</div>
                    <div style={learnTitle}>Getting Started with AI</div>
                    <div style={learnProgress}>
                      <div style={progressBar}>
                        <div style={{...progressFill, width: '60%'}}></div>
                      </div>
                      <span style={progressText}>60%</span>
                    </div>
                  </div>
                  
                  <div 
                    style={learnCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={learnBadge}>Code</div>
                    <div style={learnTitle}>React Fundamentals</div>
                    <div style={learnProgress}>
                      <div style={progressBar}>
                        <div style={{...progressFill, width: '30%'}}></div>
                      </div>
                      <span style={progressText}>30%</span>
                    </div>
                  </div>
                  
                  <div 
                    style={learnCard}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={learnBadge}>Design</div>
                    <div style={learnTitle}>UI/UX Principles</div>
                    <div style={learnProgress}>
                      <div style={progressBar}>
                        <div style={{...progressFill, width: '0%'}}></div>
                      </div>
                      <span style={progressText}>Not started</span>
                    </div>
                  </div>
                </div>

                <h2 style={{...sectionTitle, marginTop: '40px'}}>Recommended Resources</h2>
                <div style={resourcesList}>
                  <div 
                    style={resourceItem}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    }}
                  >
                    <span style={resourceIcon}>📄</span>
                    <div style={resourceContent}>
                      <div style={resourceTitle}>AI for Beginners Guide</div>
                      <div style={resourceMeta}>5 min read · Beginner</div>
                    </div>
                  </div>
                  <div 
                    style={resourceItem}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    }}
                  >
                    <span style={resourceIcon}>🎥</span>
                    <div style={resourceContent}>
                      <div style={resourceTitle}>Building Your First Chatbot</div>
                      <div style={resourceMeta}>15 min video · Intermediate</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h2 style={sectionTitle}>Account Settings</h2>
                
                <div style={settingsSection}>
                  <div style={settingsRow}>
                    <div style={settingsLabel}>Profile Visibility</div>
                    <label style={toggleSwitch}>
                      <input type="checkbox" />
                      <span style={toggleSlider}></span>
                    </label>
                  </div>
                  
                  <div style={settingsRow}>
                    <div style={settingsLabel}>Email Notifications</div>
                    <label style={toggleSwitch}>
                      <input type="checkbox" defaultChecked />
                      <span style={toggleSlider}></span>
                    </label>
                  </div>
                  
                  <div style={settingsRow}>
                    <div style={settingsLabel}>Dark Mode</div>
                    <label style={toggleSwitch}>
                      <input type="checkbox" defaultChecked />
                      <span style={toggleSlider}></span>
                    </label>
                  </div>
                </div>

                <div style={dangerZone}>
                  <h3 style={dangerTitle}>Danger Zone</h3>
                  <button 
                    style={deleteBtn}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#ef4444';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#ef4444';
                    }}
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */
const container = {
  display: "flex",
  height: "100vh",
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  background: "#0f172a",
  color: "#e2e8f0",
};

const sidebar = {
  width: "260px",
  background: "rgba(255,255,255,0.02)",
  borderRight: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  flexDirection: "column",
  height: "100vh",
};

const logoContainer = {
  padding: "24px 20px",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
};

const logo = {
  fontSize: "22px",
  fontWeight: "500",
  letterSpacing: "0.3px",
  color: "#f1f5f9",
  display: "inline-block",
};

const navItems = {
  flex: 1,
  padding: "24px 12px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const navItem = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  color: "#94a3b8",
};

const navText = {
  fontSize: "14px",
  fontWeight: "500",
};

const userProfileBottom = {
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

const logoutBtn = {
  background: "transparent",
  border: "none",
  color: "#64748b",
  cursor: "pointer",
  padding: "8px",
  borderRadius: "6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s ease",
};

const mainContent = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflowY: "auto",
};

const header = {
  padding: "24px 30px",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const pageTitle = {
  fontSize: "24px",
  fontWeight: "500",
  color: "#f1f5f9",
};

const headerRight = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const date = {
  fontSize: "14px",
  color: "#64748b",
};

const contentArea = {
  flex: 1,
  padding: "30px",
  overflowY: "auto",
};

const contentWrapper = {
  maxWidth: "900px",
  margin: "0 auto",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "40px",
};

const statCard = {
  background: "rgba(255,255,255,0.03)",
  padding: "24px",
  borderRadius: "12px",
  textAlign: "center",
};

const statNumber = {
  fontSize: "32px",
  fontWeight: "600",
  color: "#60a5fa",
  marginBottom: "8px",
};

const statLabel = {
  fontSize: "14px",
  color: "#94a3b8",
};

const sectionTitle = {
  fontSize: "18px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "20px",
};

const quickActions = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "40px",
};

const actionCard = {
  background: "rgba(255,255,255,0.03)",
  padding: "24px",
  borderRadius: "12px",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const actionIcon = {
  fontSize: "32px",
  marginBottom: "12px",
};

const actionTitle = {
  fontSize: "16px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "4px",
};

const actionDesc = {
  fontSize: "13px",
  color: "#94a3b8",
};

const activityList = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const activityItem = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "16px",
  background: "rgba(255,255,255,0.02)",
  borderRadius: "8px",
};

const activityIcon = {
  fontSize: "20px",
};

const activityContent = {
  flex: 1,
};

const activityText = {
  fontSize: "14px",
  color: "#f1f5f9",
  marginBottom: "4px",
};

const activityTime = {
  fontSize: "12px",
  color: "#64748b",
};

const connectOptions = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "40px",
};

const connectCard = {
  background: "rgba(255,255,255,0.03)",
  padding: "24px",
  borderRadius: "12px",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const connectIcon = {
  fontSize: "32px",
  marginBottom: "16px",
};

const connectTitle = {
  fontSize: "16px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "8px",
};

const connectDesc = {
  fontSize: "13px",
  color: "#94a3b8",
  lineHeight: "1.5",
};

const suggestedList = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const suggestedItem = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "16px",
  background: "rgba(255,255,255,0.02)",
  borderRadius: "8px",
};

const suggestedAvatar = {
  width: "40px",
  height: "40px",
  background: "rgba(37,99,235,0.1)",
  borderRadius: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  fontWeight: "500",
  color: "#60a5fa",
};

const suggestedInfo = {
  flex: 1,
};

const suggestedName = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "4px",
};

const suggestedBio = {
  fontSize: "12px",
  color: "#64748b",
};

const connectBtn = {
  padding: "6px 16px",
  background: "transparent",
  border: "1px solid #2563eb",
  borderRadius: "6px",
  color: "#60a5fa",
  fontSize: "12px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const learnGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "40px",
};

const learnCard = {
  background: "rgba(255,255,255,0.03)",
  padding: "20px",
  borderRadius: "12px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const learnBadge = {
  display: "inline-block",
  padding: "4px 8px",
  background: "rgba(37,99,235,0.1)",
  borderRadius: "4px",
  fontSize: "12px",
  color: "#60a5fa",
  marginBottom: "12px",
};

const learnTitle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "16px",
};

const learnProgress = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const progressBar = {
  flex: 1,
  height: "6px",
  background: "rgba(255,255,255,0.1)",
  borderRadius: "3px",
  overflow: "hidden",
};

const progressFill = {
  height: "100%",
  background: "#2563eb",
  borderRadius: "3px",
};

const progressText = {
  fontSize: "12px",
  color: "#94a3b8",
};

const resourcesList = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const resourceItem = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "16px",
  background: "rgba(255,255,255,0.02)",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const resourceIcon = {
  fontSize: "24px",
};

const resourceContent = {
  flex: 1,
};

const resourceTitle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "#f1f5f9",
  marginBottom: "4px",
};

const resourceMeta = {
  fontSize: "12px",
  color: "#64748b",
};

const settingsSection = {
  background: "rgba(255,255,255,0.02)",
  borderRadius: "12px",
  padding: "20px",
  marginBottom: "30px",
};

const settingsRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 0",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
};

const settingsLabel = {
  fontSize: "15px",
  color: "#f1f5f9",
};

const toggleSwitch = {
  position: "relative",
  display: "inline-block",
  width: "48px",
  height: "24px",
};

const toggleSlider = {
  position: "absolute",
  cursor: "pointer",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "#334155",
  borderRadius: "24px",
  transition: "0.2s",
};

const dangerZone = {
  background: "rgba(239,68,68,0.1)",
  borderRadius: "12px",
  padding: "20px",
};

const dangerTitle = {
  fontSize: "16px",
  fontWeight: "500",
  color: "#ef4444",
  marginBottom: "16px",
};

const deleteBtn = {
  padding: "10px 20px",
  background: "transparent",
  border: "1px solid #ef4444",
  borderRadius: "6px",
  color: "#ef4444",
  fontSize: "14px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

// Add hover effects via CSS
const style = document.createElement('style');
style.textContent = `
  input:checked + .toggle-slider {
    background-color: #2563eb;
  }
`;
document.head.appendChild(style);

export default Dashboard;