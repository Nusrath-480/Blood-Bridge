import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterDonor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    bloodGroup: "",
    location: "",
    phoneNumber: "",
    email: "",
    age: "",
    lastDonationDate: "",
    isAvailable: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.bloodGroup || !formData.location || !formData.phoneNumber) {
      alert("⚠️ Please fill in all required fields!");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Save to localStorage
      const oldData = JSON.parse(localStorage.getItem("donors")) || [];
      const newDonor = {
        ...formData,
        id: Date.now(),
        registrationDate: new Date().toISOString(),
        totalDonations: 0,
        livesSaved: 0
      };
      const newData = [...oldData, newDonor];
      localStorage.setItem("donors", JSON.stringify(newData));

      alert("✅ Registration submitted successfully! You're now a hero!");
      console.log("New Donor:", newDonor);
      
      setIsSubmitting(false);
      
      // Reset form after submission
      setFormData({
        fullName: "",
        bloodGroup: "",
        location: "",
        phoneNumber: "",
        email: "",
        age: "",
        lastDonationDate: "",
        isAvailable: true
      });
      
      // Navigate to home after 2 seconds
      setTimeout(() => navigate("/"), 2000);
    }, 1500);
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
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>❤️</span>
        <span style={{ ...styles.floatingIcon, top: "15%", right: "8%", animationDelay: "1s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, bottom: "20%", left: "10%", animationDelay: "2s" }}>⭐</span>
        <span style={{ ...styles.floatingIcon, top: "70%", right: "12%", animationDelay: "0.5s" }}>🏥</span>
        <span style={{ ...styles.floatingIcon, bottom: "30%", right: "20%", animationDelay: "1.5s" }}>🩺</span>
      </div>

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.iconWrapper}>
            <span style={styles.headerIcon}>❤️</span>
          </div>
          <h1 style={styles.title}>Become a Donor</h1>
          <p style={styles.subtitle}>Join us in saving lives 🩸</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>👤</span>
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Blood Group */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🩸</span>
              Blood Group *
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
              <option value="O+">O+ 🩸 (Universal Donor)</option>
              <option value="O-">O- 🩸 (Universal Donor)</option>
              <option value="AB+">AB+ 🩸 (Universal Recipient)</option>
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
              placeholder="Enter your city/area"
              value={formData.location}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Phone Number */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📞</span>
              Phone Number *
            </label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter your phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Email (Optional) */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📧</span>
              Email (Optional)
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {/* Age */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🎂</span>
              Age
            </label>
            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {/* Last Donation Date */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📅</span>
              Last Donation Date
            </label>
            <input
              type="date"
              name="lastDonationDate"
              value={formData.lastDonationDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {/* Availability Toggle */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>✅</span>
              Availability Status
            </label>
            <div style={styles.toggleContainer}>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isAvailable: true })}
                style={{
                  ...styles.toggleButton,
                  background: formData.isAvailable ? "linear-gradient(135deg, #10b981, #059669)" : "#e5e7eb",
                  color: formData.isAvailable ? "white" : "#6b7280",
                }}
              >
                ✅ Available
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isAvailable: false })}
                style={{
                  ...styles.toggleButton,
                  background: !formData.isAvailable ? "linear-gradient(135deg, #6b7280, #4b5563)" : "#e5e7eb",
                  color: !formData.isAvailable ? "white" : "#6b7280",
                }}
              >
                ❌ Not Available
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            style={{
              ...styles.button,
              opacity: isSubmitting ? 0.7 : 1,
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
              <span style={styles.loadingSpinner}>⏳ Registering...</span>
            ) : (
              <span>❤️ Register as Donor</span>
            )}
          </button>

          {/* Info Note */}
          <div style={styles.infoNote}>
            <span style={styles.infoIcon}>ℹ️</span>
            <div>
              <strong>Why register?</strong>
              <p>By registering, you'll be notified when someone needs your blood type in your area.</p>
            </div>
          </div>
        </form>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          style={styles.backButton}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.15)"}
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
    background: "rgba(207, 132, 132, 0.95)",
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
    background: "linear-gradient(135deg, #10b981, #059669)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    boxShadow: "0 5px 20px rgba(16,185,129,0.4)",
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

  inputGroup: {
    marginBottom: "20px",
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

  toggleContainer: {
    display: "flex",
    gap: "10px",
  },

  toggleButton: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 5px 15px rgba(16,185,129,0.3)",
    marginBottom: "15px",
  },

  loadingSpinner: {
    display: "inline-block",
  },

  infoNote: {
    background: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "15px",
    marginBottom: "15px",
  },

  infoIcon: {
    fontSize: "24px",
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
  
  input:focus, select:focus {
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    outline: none;
  }
  
  button:active {
    transform: scale(0.98);
  }
`;
document.head.appendChild(styleSheet);

export default RegisterDonor;