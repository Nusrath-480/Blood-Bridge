import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmergencyAlert() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: "",
    bloodGroup: "",
    location: "",
    contactNumber: "",
    urgencyLevel: "urgent",
    additionalInfo: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUrgencyChange = (level) => {
    setFormData({ ...formData, urgencyLevel: level });
    
    // Add haptic feedback for emergency levels on mobile
    if (level === "critical" && window.navigator.vibrate) {
      window.navigator.vibrate([200, 100, 200]);
    }
  };

  const handleAlert = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.patientName || !formData.bloodGroup || !formData.location || !formData.contactNumber) {
      alert("⚠️ Please fill in all required fields!");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const urgencyMessages = {
        urgent: "🚨 Emergency Alert Sent! Nearby donors are being notified...",
        critical: "🆘 CRITICAL ALERT! Emergency services and all nearby donors are being notified IMMEDIATELY!"
      };

      alert(urgencyMessages[formData.urgencyLevel]);
      console.log("Emergency Data:", formData);
      
      setIsSubmitting(false);
      
      // Reset form after submission
      setFormData({
        patientName: "",
        bloodGroup: "",
        location: "",
        contactNumber: "",
        urgencyLevel: "urgent",
        additionalInfo: ""
      });
      
      // Navigate to home after 2 seconds
      setTimeout(() => navigate("/"), 2000);
    }, 1500);
  };

  const getUrgencyColor = () => {
    switch(formData.urgencyLevel) {
      case "critical": return "#dc2626";
      case "urgent": return "#f97316";
      default: return "#dc2626";
    }
  };

  return (
    <div style={styles.container}>
      {/* Animated Background */}
      <div style={styles.animatedBg}>
        <div style={styles.gradientOrb1}></div>
        <div style={styles.gradientOrb2}></div>
        <div style={styles.gradientOrb3}></div>
      </div>

      {/* Floating Elements */}
      <div style={styles.floatingElements}>
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>🚨</span>
        <span style={{ ...styles.floatingIcon, top: "15%", right: "8%", animationDelay: "1s" }}>🆘</span>
        <span style={{ ...styles.floatingIcon, bottom: "20%", left: "10%", animationDelay: "2s" }}>⚠️</span>
        <span style={{ ...styles.floatingIcon, top: "70%", right: "12%", animationDelay: "0.5s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, bottom: "30%", right: "20%", animationDelay: "1.5s" }}>🏥</span>
      </div>

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.iconWrapper}>
            <span style={styles.headerIcon}>🚨</span>
          </div>
          <h1 style={styles.title}>Emergency Alert</h1>
          <p style={styles.subtitle}>Send immediate alert to nearby donors</p>
        </div>

        {/* Urgency Level Section */}
        <div style={styles.urgencySection}>
          <label style={styles.label}>
            <span style={styles.labelIcon}>⚠️</span>
            Emergency Level
          </label>
          <div style={styles.urgencyContainer}>
            {[
              { level: "urgent", label: "Urgent", icon: "⚠️", color: "#f97316", description: "Need blood within 4-6 hours" },
              { level: "critical", label: "Critical", icon: "🚨", color: "#dc2626", description: "Need blood immediately" }
            ].map((item) => (
              <button
                key={item.level}
                type="button"
                onClick={() => handleUrgencyChange(item.level)}
                style={{
                  ...styles.urgencyBtn,
                  background: formData.urgencyLevel === item.level 
                    ? `linear-gradient(135deg, ${item.color}, ${item.color}dd)`
                    : "rgba(255,255,255,0.1)",
                  border: formData.urgencyLevel === item.level 
                    ? `2px solid ${item.color}`
                    : "2px solid rgba(255,255,255,0.2)",
                  transform: formData.urgencyLevel === item.level ? "scale(1.05)" : "scale(1)",
                }}
              >
                <span style={styles.urgencyIcon}>{item.icon}</span>
                <div style={styles.urgencyText}>
                  <span style={styles.urgencyLabel}>{item.label}</span>
                  <span style={styles.urgencyDesc}>{item.description}</span>
                </div>
                {formData.urgencyLevel === item.level && (
                  <span style={styles.activeIndicator}>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleAlert}>
          {/* Patient Name */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>👤</span>
              Patient Name *
            </label>
            <input
              type="text"
              name="patientName"
              placeholder="Enter patient's full name"
              value={formData.patientName}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Blood Group */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🩸</span>
              Blood Group Required *
            </label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+ 🩸</option>
              <option value="A-">A- 🩸</option>
              <option value="B+">B+ 🩸</option>
              <option value="B-">B- 🩸</option>
              <option value="O+">O+ 🩸</option>
              <option value="O-">O- 🩸</option>
              <option value="AB+">AB+ 🩸</option>
              <option value="AB-">AB- 🩸</option>
            </select>
          </div>

          {/* Location */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📍</span>
              Location *
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter hospital/emergency location"
              value={formData.location}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Contact Number */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📞</span>
              Contact Number *
            </label>
            <input
              type="tel"
              name="contactNumber"
              placeholder="Enter phone number"
              value={formData.contactNumber}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Additional Info */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>💬</span>
              Additional Information (Optional)
            </label>
            <textarea
              name="additionalInfo"
              placeholder="Any specific requirements or instructions..."
              value={formData.additionalInfo}
              onChange={handleChange}
              style={styles.textarea}
              rows="3"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            style={{
              ...styles.button,
              background: `linear-gradient(135deg, ${getUrgencyColor()}, ${getUrgencyColor()}dd)`,
              opacity: isSubmitting ? 0.7 : 1,
              animation: formData.urgencyLevel === "critical" ? "pulse 1s ease-in-out infinite" : "none",
            }}
            disabled={isSubmitting}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(220,38,38,0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(220,38,38,0.3)';
            }}
          >
            {isSubmitting ? (
              <span style={styles.loadingSpinner}>⏳ Sending Alert...</span>
            ) : (
              <span>
                {formData.urgencyLevel === "critical" && "🚨 "}
                {formData.urgencyLevel === "urgent" && "⚠️ "}
                Send Emergency Alert
              </span>
            )}
          </button>

          {/* Emergency Warning */}
          {formData.urgencyLevel === "critical" && (
            <div style={styles.criticalWarning}>
              <span style={styles.warningIcon}>🆘</span>
              <div>
                <strong style={styles.warningTitle}>CRITICAL EMERGENCY!</strong>
                <p style={styles.warningText}>This will notify emergency services and all nearby donors immediately.</p>
              </div>
            </div>
          )}

          {formData.urgencyLevel === "urgent" && (
            <div style={styles.urgentWarning}>
              <span style={styles.warningIcon}>⚠️</span>
              <div>
                <strong>URGENT REQUEST</strong>
                <p>Nearby donors will be notified about this urgent requirement.</p>
              </div>
            </div>
          )}
        </form>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          style={styles.backButton}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(12, 7, 7, 0.15)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.1)"}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    padding: "20px",
    overflowX: "hidden",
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

  gradientOrb1: {
    position: "absolute",
    top: "-20%",
    right: "-10%",
    width: "300px",
    height: "300px",
    background: "radial-gradient(circle, rgba(220,38,38,0.4) 0%, rgba(220,38,38,0) 70%)",
    borderRadius: "50%",
    animation: "float 8s ease-in-out infinite",
  },

  gradientOrb2: {
    position: "absolute",
    bottom: "-20%",
    left: "-10%",
    width: "250px",
    height: "250px",
    background: "radial-gradient(circle, rgba(220,38,38,0.3) 0%, rgba(220,38,38,0) 70%)",
    borderRadius: "50%",
    animation: "float 6s ease-in-out infinite reverse",
  },

  gradientOrb3: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "200px",
    height: "200px",
    background: "radial-gradient(circle, rgba(220,38,38,0.2) 0%, rgba(220,38,38,0) 70%)",
    borderRadius: "50%",
    transform: "translate(-50%, -50%)",
    animation: "pulse 4s ease-in-out infinite",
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
    fontSize: "35px",
    opacity: 0.3,
    animation: "float 6s ease-in-out infinite",
  },

  card: {
    position: "relative",
    zIndex: 2,
    background: "rgba(192, 107, 107, 0.95)",
    backdropFilter: "blur(10px)",
    padding: "30px",
    borderRadius: "30px",
    width: "90%",
    maxWidth: "500px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    animation: "slideIn 0.5s ease-out",
  },

  cardHeader: {
    textAlign: "center",
    marginBottom: "30px",
  },

  iconWrapper: {
    width: "80px",
    height: "80px",
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    boxShadow: "0 5px 20px rgba(220,38,38,0.4)",
    animation: "pulse 2s ease-in-out infinite",
  },

  headerIcon: {
    fontSize: "40px",
  },

  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 5px 0",
  },

  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },

  urgencySection: {
    marginBottom: "25px",
  },

  label: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "10px",
  },

  labelIcon: {
    fontSize: "16px",
  },

  urgencyContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  urgencyBtn: {
    padding: "15px",
    borderRadius: "15px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    position: "relative",
    color: "white",
    textAlign: "left",
  },

  urgencyIcon: {
    fontSize: "28px",
  },

  urgencyText: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },

  urgencyLabel: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "4px",
  },

  urgencyDesc: {
    fontSize: "11px",
    opacity: 0.9,
  },

  activeIndicator: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "white",
    color: "#10b981",
    borderRadius: "50%",
    width: "22px",
    height: "22px",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  inputGroup: {
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px 15px",
    fontSize: "14px",
    borderRadius: "12px",
    border: "2px solid #e5e7eb",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },

  textarea: {
    width: "100%",
    padding: "12px 15px",
    fontSize: "14px",
    borderRadius: "12px",
    border: "2px solid #e5e7eb",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    resize: "vertical",
  },

  button: {
    width: "100%",
    padding: "14px",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 5px 15px rgba(220,38,38,0.3)",
    marginBottom: "15px",
  },

  loadingSpinner: {
    display: "inline-block",
  },

  criticalWarning: {
    background: "linear-gradient(135deg, #fee2e2, #fecaca)",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "15px",
    border: "2px solid #dc2626",
    animation: "shake 0.5s ease-in-out",
  },

  urgentWarning: {
    background: "linear-gradient(135deg, #fed7aa, #fed7aa)",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "15px",
    border: "2px solid #f97316",
  },

  warningIcon: {
    fontSize: "32px",
  },

  warningTitle: {
    fontSize: "14px",
    color: "#991b1b",
    display: "block",
    marginBottom: "4px",
  },

  warningText: {
    fontSize: "12px",
    color: "#991b1b",
    margin: 0,
  },

  backButton: {
    width: "100%",
    padding: "12px",
    background: "rgba(0,0,0,0.1)",
    color: "#374151",
    border: "none",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
  },
};

// Add animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.9; }
  }
  
  @keyframes gradientShift {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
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
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  
  input:focus, textarea:focus {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
    outline: none;
  }
  
  button:active {
    transform: scale(0.98);
  }
`;
document.head.appendChild(styleSheet);

export default EmergencyAlert;