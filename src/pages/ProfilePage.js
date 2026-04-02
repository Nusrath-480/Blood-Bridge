import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();
  
  // User profile state
  const [profile, setProfile] = useState({
    name: "Nusrath Begum",
    role: "Blood Donor",
    bloodGroup: "O+",
    location: "Hyderabad, Telangana",
    phone: "+91 98765 43210",
    email: "nusrath@bloodbridge.com",
    isAvailable: true,
    totalDonations: 12,
    livesSaved: 36,
    lastDonation: "2024-02-15",
    memberSince: "January 2023",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  // Toggle availability
  const toggleAvailability = () => {
    setProfile({
      ...profile,
      isAvailable: !profile.isAvailable,
    });
  };

  // Handle edit profile
  const handleEditClick = () => {
    if (isEditing) {
      // Save changes
      setProfile(editForm);
      setIsEditing(false);
      alert("✅ Profile updated successfully!");
    } else {
      // Start editing
      setEditForm(profile);
      setIsEditing(true);
    }
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm(profile);
  };

  // Calculate days since last donation
  const getDaysSinceLastDonation = () => {
    const last = new Date(profile.lastDonation);
    const today = new Date();
    const diffTime = Math.abs(today - last);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Check if eligible to donate (minimum 90 days gap)
  const isEligible = getDaysSinceLastDonation() >= 90;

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
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>👤</span>
        <span style={{ ...styles.floatingIcon, top: "15%", right: "8%", animationDelay: "1s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, bottom: "20%", left: "10%", animationDelay: "2s" }}>❤️</span>
        <span style={{ ...styles.floatingIcon, top: "70%", right: "12%", animationDelay: "0.5s" }}>⭐</span>
      </div>

      {/* Profile Header */}
      <div style={styles.header}>
        <div style={styles.headerOverlay}>
          <div style={styles.avatarContainer}>
            <div style={styles.avatarWrapper}>
              <div style={styles.avatarRing}>
                <div style={styles.avatar}>
                  <span style={styles.avatarEmoji}>👤</span>
                </div>
              </div>
            </div>
            {!isEditing ? (
              <>
                <h1 style={styles.name}>{profile.name}</h1>
                <div style={styles.roleContainer}>
                  <span style={styles.roleIcon}>🩸</span>
                  <p style={styles.role}>{profile.role}</p>
                  <div style={styles.verifiedBadge}>✓ Verified</div>
                </div>
              </>
            ) : (
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                style={styles.editNameInput}
                placeholder="Name"
              />
            )}
          </div>
        </div>
      </div>

      {/* Profile Details Section */}
      <div style={styles.content}>
        <div style={styles.glassCard}>
          <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>📋</span>
            Profile Details
          </h2>

          {!isEditing ? (
            <div style={styles.detailsGrid}>
              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>🩸</span>
                <div>
                  <p style={styles.detailLabel}>Blood Group</p>
                  <p style={styles.detailValue}>{profile.bloodGroup}</p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>📍</span>
                <div>
                  <p style={styles.detailLabel}>Location</p>
                  <p style={styles.detailValue}>{profile.location}</p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>📞</span>
                <div>
                  <p style={styles.detailLabel}>Phone Number</p>
                  <p style={styles.detailValue}>{profile.phone}</p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>📧</span>
                <div>
                  <p style={styles.detailLabel}>Email</p>
                  <p style={styles.detailValue}>{profile.email}</p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>⏰</span>
                <div>
                  <p style={styles.detailLabel}>Availability Status</p>
                  <div style={styles.statusContainer}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: profile.isAvailable ? "#10b981" : "#6b7280",
                      }}
                    >
                      {profile.isAvailable ? "Available" : "Not Available"}
                    </span>
                    {profile.isAvailable && isEligible && (
                      <span style={styles.eligibleBadge}>✓ Eligible to Donate</span>
                    )}
                    {profile.isAvailable && !isEligible && (
                      <span style={styles.waitingBadge}>
                        ⏳ {90 - getDaysSinceLastDonation()} days until eligible
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={styles.editForm}>
              <div style={styles.editField}>
                <label style={styles.editLabel}>Blood Group</label>
                <select
                  name="bloodGroup"
                  value={editForm.bloodGroup}
                  onChange={handleEditChange}
                  style={styles.editInput}
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div style={styles.editField}>
                <label style={styles.editLabel}>Location</label>
                <input
                  type="text"
                  name="location"
                  value={editForm.location}
                  onChange={handleEditChange}
                  style={styles.editInput}
                />
              </div>

              <div style={styles.editField}>
                <label style={styles.editLabel}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={editForm.phone}
                  onChange={handleEditChange}
                  style={styles.editInput}
                />
              </div>

              <div style={styles.editField}>
                <label style={styles.editLabel}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  style={styles.editInput}
                />
              </div>
            </div>
          )}
        </div>

        {/* Donation Stats Section */}
        <div style={styles.glassCard}>
          <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>📊</span>
            Donation Impact
          </h2>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <span style={styles.statIcon}>🩸</span>
              <div>
                <p style={styles.statValue}>{profile.totalDonations}</p>
                <p style={styles.statLabel}>Total Donations</p>
              </div>
            </div>

            <div style={styles.statItem}>
              <span style={styles.statIcon}>❤️</span>
              <div>
                <p style={styles.statValue}>{profile.livesSaved}</p>
                <p style={styles.statLabel}>Lives Saved</p>
              </div>
            </div>

            <div style={styles.statItem}>
              <span style={styles.statIcon}>📅</span>
              <div>
                <p style={styles.statValue}>
                  {new Date(profile.lastDonation).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p style={styles.statLabel}>Last Donation</p>
              </div>
            </div>
          </div>

          <div style={styles.memberSince}>
            <span style={styles.memberIcon}>⭐</span>
            <p style={styles.memberText}>Member since {profile.memberSince}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button
            style={styles.editButton}
            onClick={handleEditClick}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(220, 38, 38, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(220, 38, 38, 0.2)";
            }}
          >
            {isEditing ? "💾 Save Changes" : "✏️ Edit Profile"}
          </button>

          {isEditing && (
            <button
              style={styles.cancelButton}
              onClick={handleCancelEdit}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              ❌ Cancel
            </button>
          )}

          <button
            style={{
              ...styles.toggleButton,
              backgroundColor: profile.isAvailable ? "#6b7280" : "#10b981",
            }}
            onClick={toggleAvailability}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {profile.isAvailable ? "🔴 Mark as Unavailable" : "🟢 Mark as Available"}
          </button>
        </div>

        {/* Eligibility Info */}
        <div style={styles.infoCard}>
          <div style={styles.infoIcon}>ℹ️</div>
          <div style={styles.infoContent}>
            <p style={styles.infoTitle}>Donation Eligibility</p>
            <p style={styles.infoText}>
              You can donate blood every 90 days. 
              {isEligible
                ? " You are eligible to donate blood now! 🎉"
                : ` You can donate again in ${90 - getDaysSinceLastDonation()} days.`}
            </p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        style={styles.backButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(220,38,38,0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 5px 15px rgba(220,38,38,0.3)';
        }}
      >
        ← Back to Home
      </button>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    paddingBottom: "100px",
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

  header: {
    position: "relative",
    zIndex: 2,
    background: "linear-gradient(135deg, rgba(220,38,38,0.95), rgba(185,28,28,0.95))",
    padding: "40px 20px",
    borderBottomLeftRadius: "30px",
    borderBottomRightRadius: "30px",
    boxShadow: "0 4px 20px rgba(220, 38, 38, 0.3)",
    marginBottom: "20px",
    backdropFilter: "blur(10px)",
  },

  headerOverlay: {
    maxWidth: "600px",
    margin: "0 auto",
  },

  avatarContainer: {
    textAlign: "center",
  },

  avatarWrapper: {
    display: "inline-block",
  },

  avatarRing: {
    width: "120px",
    height: "120px",
    background: "linear-gradient(135deg, #fff, #fee2e2)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    animation: "pulse 2s ease-in-out infinite",
  },

  avatar: {
    width: "110px",
    height: "110px",
    backgroundColor: "white",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
  },

  avatarEmoji: {
    fontSize: "55px",
  },

  name: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "white",
    margin: "0 0 8px 0",
    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
  },

  roleContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },

  roleIcon: {
    fontSize: "16px",
  },

  role: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.95)",
    margin: 0,
  },

  verifiedBadge: {
    backgroundColor: "#10b981",
    padding: "2px 8px",
    borderRadius: "12px",
    fontSize: "10px",
    fontWeight: "bold",
    color: "white",
    marginLeft: "8px",
  },

  editNameInput: {
    fontSize: "24px",
    fontWeight: "bold",
    padding: "10px",
    borderRadius: "10px",
    border: "2px solid white",
    backgroundColor: "rgba(255,255,255,0.9)",
    width: "80%",
    textAlign: "center",
    marginTop: "10px",
  },

  content: {
    position: "relative",
    zIndex: 2,
    maxWidth: "600px",
    margin: "0 auto",
    padding: "0 20px",
  },

  glassCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "25px",
    marginBottom: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  cardTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 20px 0",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    borderBottom: "2px solid #fee2e2",
    paddingBottom: "12px",
  },

  cardIcon: {
    fontSize: "24px",
  },

  detailsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  detailItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "15px",
  },

  detailIcon: {
    fontSize: "24px",
    minWidth: "30px",
  },

  detailLabel: {
    fontSize: "12px",
    color: "#6b7280",
    margin: "0 0 4px 0",
    textTransform: "uppercase",
    fontWeight: "600",
  },

  detailValue: {
    fontSize: "16px",
    color: "#1f2937",
    margin: 0,
    fontWeight: "500",
  },

  statusContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "5px",
  },

  statusBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    color: "white",
    fontSize: "13px",
    fontWeight: "bold",
    width: "fit-content",
  },

  eligibleBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    backgroundColor: "#10b981",
    color: "white",
    fontSize: "12px",
    fontWeight: "bold",
    width: "fit-content",
  },

  waitingBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    backgroundColor: "#f59e0b",
    color: "white",
    fontSize: "12px",
    fontWeight: "bold",
    width: "fit-content",
  },

  editForm: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  editField: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  editLabel: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },

  editInput: {
    padding: "10px 12px",
    fontSize: "14px",
    border: "2px solid #e5e7eb",
    borderRadius: "10px",
    outline: "none",
    transition: "all 0.3s ease",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "20px",
  },

  statItem: {
    textAlign: "center",
  },

  statIcon: {
    fontSize: "32px",
    display: "block",
    marginBottom: "8px",
  },

  statValue: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#dc2626",
    margin: "0",
  },

  statLabel: {
    fontSize: "11px",
    color: "#6b7280",
    margin: "4px 0 0 0",
  },

  memberSince: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    paddingTop: "15px",
    borderTop: "1px solid #fee2e2",
    marginTop: "10px",
  },

  memberIcon: {
    fontSize: "18px",
  },

  memberText: {
    fontSize: "13px",
    color: "#6b7280",
    margin: 0,
  },

  actionButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "20px",
  },

  editButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(220, 38, 38, 0.2)",
  },

  cancelButton: {
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    padding: "12px",
    fontSize: "14px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  toggleButton: {
    color: "white",
    border: "none",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  infoCard: {
    backgroundColor: "rgba(254, 243, 199, 0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  infoIcon: {
    fontSize: "24px",
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: "13px",
    fontWeight: "bold",
    color: "#92400e",
    margin: "0 0 4px 0",
  },

  infoText: {
    fontSize: "12px",
    color: "#92400e",
    margin: 0,
  },

  backButton: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    padding: "12px 24px",
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 5px 15px rgba(220,38,38,0.3)",
    zIndex: 100,
  },
};

// Add CSS animations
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
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  input:focus, select:focus {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
  }
  
  button:active {
    transform: scale(0.98);
  }
  
  .glass-card {
    animation: slideIn 0.5s ease-out;
  }
`;
document.head.appendChild(styleSheet);

export default ProfilePage;