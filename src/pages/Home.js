import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const actionButtons = [
    {
      id: 1,
      title: "Request Blood",
      icon: "🩸",
      path: "/request",
      gradient: "linear-gradient(135deg, #ff6b6b, #dc2626, #b91c1c)",
      description: "Urgent need"
    },
    {
      id: 2,
      title: "Become a Donor",
      icon: "❤️",
      path: "/register",
      gradient: "linear-gradient(135deg, #34d399, #10b981, #059669)",
      description: "Save lives"
    },
    {
      id: 3,
      title: "Emergency Alert",
      icon: "⚠️",
      path: "/emergency",
      gradient: "linear-gradient(135deg, #fbbf24, #f97316, #ea580c)",
      description: "SOS"
    },
    {
      id: 4,
      title: "Find Nearby",
      icon: "📍",
      path: "/map",
      gradient: "linear-gradient(135deg, #6b7280, #374151, #111827)",
      description: "Donors near you"
    }
  ];

  const stats = [
    { id: 1, value: "500+", label: "Active Donors", icon: "🩸" },
    { id: 2, value: "1,200+", label: "Lives Saved", icon: "❤️" },
    { id: 3, value: "24/7", label: "Emergency", icon: "🚨" }
  ];

  return (
    <div style={styles.container}>
      {/* Animated Gradient Background */}
      <div style={styles.animatedBg}></div>
      
      {/* Mouse Follower Glow */}
      <div 
        style={{
          ...styles.mouseGlow,
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
        }}
      />

      {/* Floating Elements */}
      <div style={styles.floatingElements}>
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, top: "20%", right: "8%", animationDelay: "1s" }}>❤️</span>
        <span style={{ ...styles.floatingIcon, bottom: "15%", left: "10%", animationDelay: "2s" }}>🏥</span>
        <span style={{ ...styles.floatingIcon, top: "60%", right: "12%", animationDelay: "0.5s" }}>🩺</span>
        <span style={{ ...styles.floatingIcon, bottom: "30%", left: "15%", animationDelay: "1.5s" }}>💉</span>
        <span style={{ ...styles.floatingIcon, top: "40%", left: "20%", animationDelay: "2.5s" }}>⭐</span>
      </div>

      {/* Header Section */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoContainer}>
            <div style={styles.logoGlow}>
              <span style={styles.logoIcon}>🩸</span>
            </div>
            <div>
              <h1 style={styles.appName}>BloodBridge</h1>
              <p style={styles.tagline}>Connecting Lives in Seconds</p>
            </div>
          </div>
          <div style={styles.greetingCard}>
            <span style={styles.greetingEmoji}>👋</span>
            <div>
              <p style={styles.greetingText}>{getGreeting()}</p>
              <p style={styles.greetingSub}>Ready to help?</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h2 style={styles.heroTitle}>
            Every Drop <span style={styles.highlight}>Counts</span>
          </h2>
          <p style={styles.heroSubtitle}>Join us in saving lives with every donation</p>
          <div style={styles.heroButtons}>
            <button style={styles.heroBtn} onClick={() => navigate("/register")}>
              Become a Hero 🦸
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={styles.statsContainer}>
        {stats.map((stat) => (
          <div key={stat.id} style={styles.statCard}>
            <div style={styles.statIconBg}>{stat.icon}</div>
            <div>
              <h3 style={styles.statValue}>{stat.value}</h3>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons Grid */}
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <p style={styles.sectionSub}>Choose an option to get started</p>
      </div>

      <div style={styles.grid}>
        {actionButtons.map((btn) => (
          <div
            key={btn.id}
            style={styles.card}
            onClick={() => navigate(btn.path)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            }}
          >
            <div style={{ ...styles.cardInner, background: btn.gradient }}>
              <div style={styles.cardIconWrapper}>
                <span style={styles.icon}>{btn.icon}</span>
              </div>
              <h3 style={styles.cardTitle}>{btn.title}</h3>
              <p style={styles.cardDescription}>{btn.description}</p>
              <div style={styles.cardArrow}>→</div>
            </div>
          </div>
        ))}
      </div>

      {/* Motivational Quote */}
      <div style={styles.quoteCard}>
        <div style={styles.quoteContent}>
          <span style={styles.quoteIcon}>🌟</span>
          <p style={styles.quoteText}>
            "Give Blood, Save Lives, Be a Hero Today."
          </p>
          <div style={styles.quoteDrops}>
            <span style={styles.quoteDrop}>🩸</span>
            <span style={{ ...styles.quoteDrop, animationDelay: '0.3s' }}>🩸</span>
            <span style={{ ...styles.quoteDrop, animationDelay: '0.6s' }}>🩸</span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar - Map option removed */}
      <nav style={styles.navbar}>
        <div style={styles.navItem} onClick={() => navigate("/")}>
          <span style={styles.navIcon}>🏠</span>
          <p style={styles.navLabel}>Home</p>
          <div style={styles.navActive}></div>
        </div>
        <div style={styles.navItem} onClick={() => navigate("/search")}>
          <span style={styles.navIcon}>🔍</span>
          <p style={styles.navLabel}>Search</p>
        </div>
        <div style={styles.navItem} onClick={() => navigate("/profile")}>
          <span style={styles.navIcon}>👤</span>
          <p style={styles.navLabel}>Profile</p>
        </div>
      </nav>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    paddingBottom: "80px",
    overflowX: "hidden",
    color: "white",
  },

  animatedBg: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.3) 0%, rgba(0,0,0,0) 50%), radial-gradient(circle at 80% 80%, rgba(139, 0, 0, 0.3) 0%, rgba(0,0,0,0) 50%)",
    animation: "gradientShift 10s ease infinite",
    zIndex: 0,
  },

  mouseGlow: {
    position: "fixed",
    width: "300px",
    height: "300px",
    background: "radial-gradient(circle, rgba(220,38,38,0.3) 0%, rgba(220,38,38,0) 70%)",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 1,
    transition: "all 0.1s ease",
  },

  floatingElements: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
    zIndex: 1,
  },

  floatingIcon: {
    position: "absolute",
    fontSize: "30px",
    opacity: 0.3,
    animation: "float 6s ease-in-out infinite",
  },

  header: {
    position: "relative",
    zIndex: 2,
    padding: "20px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },

  headerContent: {
    maxWidth: "600px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  logoGlow: {
    width: "50px",
    height: "50px",
    background: "rgba(220,38,38,0.3)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    animation: "pulse 2s ease-in-out infinite",
  },

  logoIcon: {
    fontSize: "30px",
    animation: "rotate 4s linear infinite",
  },

  appName: {
    fontSize: "22px",
    fontWeight: "bold",
    margin: 0,
    background: "linear-gradient(135deg, #fff, #ff6b6b)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  tagline: {
    fontSize: "11px",
    margin: "4px 0 0 0",
    opacity: 0.9,
  },

  greetingCard: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "rgba(255,255,255,0.15)",
    padding: "8px 15px",
    borderRadius: "20px",
    backdropFilter: "blur(10px)",
  },

  greetingEmoji: {
    fontSize: "24px",
  },

  greetingText: {
    fontSize: "12px",
    fontWeight: "bold",
    margin: 0,
  },

  greetingSub: {
    fontSize: "10px",
    margin: "2px 0 0 0",
    opacity: 0.8,
  },

  hero: {
    position: "relative",
    zIndex: 2,
    padding: "40px 20px",
    textAlign: "center",
  },

  heroContent: {
    maxWidth: "600px",
    margin: "0 auto",
  },

  heroTitle: {
    fontSize: "42px",
    fontWeight: "bold",
    margin: "0 0 10px 0",
    background: "linear-gradient(135deg, #fff, #ff6b6b)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  highlight: {
    background: "linear-gradient(135deg, #ff6b6b, #dc2626)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  heroSubtitle: {
    fontSize: "16px",
    opacity: 0.9,
    margin: "0 0 20px 0",
  },

  heroBtn: {
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    border: "none",
    padding: "12px 30px",
    borderRadius: "50px",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(220,38,38,0.3)",
  },

  statsContainer: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },

  statCard: {
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  statIconBg: {
    width: "45px",
    height: "45px",
    background: "rgba(220,38,38,0.3)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
  },

  statValue: {
    fontSize: "20px",
    fontWeight: "bold",
    margin: 0,
  },

  statLabel: {
    fontSize: "10px",
    margin: "4px 0 0 0",
    opacity: 0.8,
  },

  sectionHeader: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    padding: "20px",
  },

  sectionTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    margin: 0,
  },

  sectionSub: {
    fontSize: "14px",
    opacity: 0.8,
    margin: "8px 0 0 0",
  },

  grid: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },

  card: {
    borderRadius: "20px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },

  cardInner: {
    padding: "25px 15px",
    textAlign: "center",
    position: "relative",
    height: "100%",
  },

  cardIconWrapper: {
    width: "60px",
    height: "60px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
  },

  icon: {
    fontSize: "32px",
  },

  cardTitle: {
    fontSize: "16px",
    fontWeight: "bold",
    margin: "0 0 5px 0",
  },

  cardDescription: {
    fontSize: "11px",
    margin: 0,
    opacity: 0.9,
  },

  cardArrow: {
    position: "absolute",
    bottom: "15px",
    right: "15px",
    fontSize: "20px",
    opacity: 0,
    transition: "all 0.3s ease",
  },

  quoteCard: {
    position: "relative",
    zIndex: 2,
    maxWidth: "600px",
    margin: "20px auto",
    padding: "20px",
  },

  quoteContent: {
    background: "rgba(0,0,0,0.3)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "30px",
    textAlign: "center",
  },

  quoteIcon: {
    fontSize: "40px",
    display: "block",
    marginBottom: "15px",
  },

  quoteText: {
    fontSize: "20px",
    fontWeight: "bold",
    lineHeight: "1.4",
    margin: "0 0 20px 0",
  },

  quoteDrops: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },

  quoteDrop: {
    fontSize: "24px",
    animation: "bounce 2s ease-in-out infinite",
    display: "inline-block",
  },

  navbar: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "space-around",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(20px)",
    padding: "10px 20px",
    boxShadow: "0 -4px 20px rgba(0,0,0,0.1)",
    zIndex: 100,
  },

  navItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    position: "relative",
  },

  navIcon: {
    fontSize: "24px",
    marginBottom: "4px",
  },

  navLabel: {
    fontSize: "11px",
    margin: 0,
    color: "#6b7280",
  },

  navActive: {
    position: "absolute",
    bottom: "-10px",
    width: "30px",
    height: "3px",
    background: "#dc2626",
    borderRadius: "3px",
  },
};

// Add all animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.1); opacity: 0.8; }
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes gradientShift {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  
  .card:hover .card-arrow {
    opacity: 1;
    transform: translateX(5px);
  }
  
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(220,38,38,0.4);
  }
  
  button:active {
    transform: translateY(0);
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .stat-card, .card, .quote-content {
    animation: slideIn 0.6s ease-out;
  }
`;
document.head.appendChild(styleSheet);

export default Home;