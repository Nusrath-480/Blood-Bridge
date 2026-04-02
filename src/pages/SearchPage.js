import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const navigate = useNavigate();
  
  // Mock donor data
  const mockDonors = [
    {
      id: 1,
      name: "Rahul Sharma",
      bloodGroup: "A+",
      location: "MG Road, Bangalore",
      phone: "+91 98765 43210",
      distance: "1.2 km",
      availability: "Available",
      lastDonated: "2 months ago"
    },
    {
      id: 2,
      name: "Priya Patel",
      bloodGroup: "B+",
      location: "Indiranagar, Bangalore",
      phone: "+91 98765 43211",
      distance: "2.5 km",
      availability: "Available",
      lastDonated: "1 month ago"
    },
    {
      id: 3,
      name: "Amit Kumar",
      bloodGroup: "O+",
      location: "Koramangala, Bangalore",
      phone: "+91 98765 43212",
      distance: "3.0 km",
      availability: "Not Available",
      lastDonated: "1 week ago"
    },
    {
      id: 4,
      name: "Sneha Reddy",
      bloodGroup: "AB+",
      location: "Whitefield, Bangalore",
      phone: "+91 98765 43213",
      distance: "5.1 km",
      availability: "Available",
      lastDonated: "3 months ago"
    },
    {
      id: 5,
      name: "Vikram Singh",
      bloodGroup: "A-",
      location: "Jayanagar, Bangalore",
      phone: "+91 98765 43214",
      distance: "1.8 km",
      availability: "Available",
      lastDonated: "Just now"
    },
    {
      id: 6,
      name: "Neha Gupta",
      bloodGroup: "B-",
      location: "HSR Layout, Bangalore",
      phone: "+91 98765 43215",
      distance: "2.2 km",
      availability: "Available",
      lastDonated: "2 weeks ago"
    },
    {
      id: 7,
      name: "Rajesh Kumar",
      bloodGroup: "O-",
      location: "Electronic City, Bangalore",
      phone: "+91 98765 43216",
      distance: "8.0 km",
      availability: "Not Available",
      lastDonated: "1 day ago"
    },
    {
      id: 8,
      name: "Anjali Nair",
      bloodGroup: "AB-",
      location: "Marathahalli, Bangalore",
      phone: "+91 98765 43217",
      distance: "4.3 km",
      availability: "Available",
      lastDonated: "2 months ago"
    },
  ];

  // State management
  const [location, setLocation] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [filteredDonors, setFilteredDonors] = useState(mockDonors);
  const [hasSearched, setHasSearched] = useState(false);

  // Blood group options
  const bloodGroups = ["", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

  // Handle search
  const handleSearch = () => {
    setHasSearched(true);
    
    let results = [...mockDonors];
    
    // Filter by blood group
    if (bloodGroup) {
      results = results.filter(donor => donor.bloodGroup === bloodGroup);
    }
    
    // Filter by location (case-insensitive partial match)
    if (location.trim()) {
      results = results.filter(donor => 
        donor.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    
    setFilteredDonors(results);
  };

  // Handle reset
  const handleReset = () => {
    setLocation("");
    setBloodGroup("");
    setFilteredDonors(mockDonors);
    setHasSearched(false);
  };

  // Handle contact button click
  const handleContact = (donorName, phone) => {
    alert(`📞 Connecting you with ${donorName}\nPhone: ${phone}\n\nThank you for saving lives! 🩸`);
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
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>🔍</span>
        <span style={{ ...styles.floatingIcon, top: "15%", right: "8%", animationDelay: "1s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, bottom: "20%", left: "10%", animationDelay: "2s" }}>📍</span>
        <span style={{ ...styles.floatingIcon, top: "70%", right: "12%", animationDelay: "0.5s" }}>❤️</span>
      </div>

      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.iconWrapper}>
            <span style={styles.headerIcon}>🔍</span>
          </div>
          <div>
            <h1 style={styles.title}>Search Donors</h1>
            <p style={styles.subtitle}>Find donors by blood group and location</p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div style={styles.searchSection}>
        <div style={styles.searchCard}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📍</span>
              Location
            </label>
            <input
              type="text"
              style={styles.input}
              placeholder="Enter city or area..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🩸</span>
              Blood Group
            </label>
            <select
              style={styles.select}
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            >
              {bloodGroups.map((group) => (
                <option key={group || "all"} value={group}>
                  {group || "All Blood Groups"}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.buttonGroup}>
            <button style={styles.searchButton} onClick={handleSearch}>
              🔍 Search Donors
            </button>
            <button style={styles.resetButton} onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div style={styles.resultsSection}>
        <div style={styles.resultsHeader}>
          <h2 style={styles.resultsTitle}>
            📋 Available Donors ({filteredDonors.length})
          </h2>
          {hasSearched && filteredDonors.length === 0 && (
            <p style={styles.noResults}>No donors found matching your criteria</p>
          )}
        </div>

        <div style={styles.donorsGrid}>
          {filteredDonors.map((donor) => (
            <div key={donor.id} style={styles.donorCard}>
              <div style={styles.cardHeader}>
                <div style={styles.avatarContainer}>
                  <span style={styles.avatar}>👤</span>
                </div>
                <div style={styles.donorInfo}>
                  <h3 style={styles.donorName}>{donor.name}</h3>
                  <div style={styles.bloodGroupBadge}>
                    <span style={styles.bloodIcon}>🩸</span>
                    <span style={styles.bloodText}>{donor.bloodGroup}</span>
                  </div>
                </div>
                <div style={{
                  ...styles.availabilityBadge,
                  backgroundColor: donor.availability === "Available" ? "#10b981" : "#6b7280"
                }}>
                  {donor.availability === "Available" ? "✅ Available" : "⏸️ Not Available"}
                </div>
              </div>

              <div style={styles.cardDetails}>
                <div style={styles.detailItem}>
                  <span style={styles.detailIcon}>📍</span>
                  <div>
                    <p style={styles.detailLabel}>Location</p>
                    <p style={styles.detailValue}>{donor.location}</p>
                    <p style={styles.distance}>{donor.distance} away</p>
                  </div>
                </div>

                <div style={styles.detailItem}>
                  <span style={styles.detailIcon}>📞</span>
                  <div>
                    <p style={styles.detailLabel}>Phone</p>
                    <p style={styles.detailValue}>{donor.phone}</p>
                  </div>
                </div>

                <div style={styles.detailItem}>
                  <span style={styles.detailIcon}>📅</span>
                  <div>
                    <p style={styles.detailLabel}>Last Donated</p>
                    <p style={styles.detailValue}>{donor.lastDonated}</p>
                  </div>
                </div>
              </div>

              <button
                style={styles.contactButton}
                onClick={() => handleContact(donor.name, donor.phone)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(220, 38, 38, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.2)';
                }}
              >
                📞 Contact Now
              </button>
            </div>
          ))}
        </div>

        {/* Show message when no results */}
        {hasSearched && filteredDonors.length === 0 && (
          <div style={styles.emptyState}>
            <span style={styles.emptyIcon}>🩸</span>
            <p style={styles.emptyText}>No donors found</p>
            <p style={styles.emptySubtext}>Try changing your search criteria</p>
            <button style={styles.resetSearchButton} onClick={handleReset}>
              Clear Filters
            </button>
          </div>
        )}

        {/* Show tips when no search has been performed */}
        {!hasSearched && filteredDonors.length > 0 && (
          <div style={styles.tipsCard}>
            <span style={styles.tipsIcon}>💡</span>
            <p style={styles.tipsText}>
              Tip: Select a blood group and location to find matching donors near you!
            </p>
          </div>
        )}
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
    minHeight: '100vh',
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
    marginBottom: "20px",
  },

  headerContent: {
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    margin: "20px auto 0",
  },

  iconWrapper: {
    width: "60px",
    height: "60px",
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 5px 15px rgba(220,38,38,0.3)",
  },

  headerIcon: {
    fontSize: "30px",
  },

  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: 0,
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7280",
    margin: "5px 0 0 0",
  },

  searchSection: {
    position: "relative",
    zIndex: 2,
    maxWidth: "600px",
    margin: "0 auto",
    padding: "0 20px",
    marginBottom: "30px",
  },

  searchCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "25px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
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
    marginBottom: "8px",
  },

  labelIcon: {
    fontSize: "18px",
  },

  input: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "16px",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "white",
  },

  select: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "16px",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    outline: "none",
    backgroundColor: "white",
    cursor: "pointer",
  },

  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginTop: "10px",
  },

  searchButton: {
    flex: 1,
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "14px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(220, 38, 38, 0.2)",
  },

  resetButton: {
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    padding: "14px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  resultsSection: {
    position: "relative",
    zIndex: 2,
    maxWidth: "600px",
    margin: "0 auto",
    padding: "0 20px",
  },

  resultsHeader: {
    marginBottom: "20px",
  },

  resultsTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 10px 0",
  },

  noResults: {
    color: "#dc2626",
    fontSize: "14px",
    margin: 0,
  },

  donorsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  donorCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
    paddingBottom: "15px",
    borderBottom: "2px solid #fee2e2",
    position: "relative",
  },

  avatarContainer: {
    width: "60px",
    height: "60px",
    backgroundColor: "#fee2e2",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  avatar: {
    fontSize: "32px",
  },

  donorInfo: {
    flex: 1,
  },

  donorName: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 8px 0",
  },

  bloodGroupBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    backgroundColor: "#dc2626",
    padding: "4px 12px",
    borderRadius: "20px",
    color: "white",
    fontSize: "14px",
    fontWeight: "bold",
  },

  bloodIcon: {
    fontSize: "14px",
  },

  bloodText: {
    fontSize: "14px",
  },

  availabilityBadge: {
    position: "absolute",
    top: "0",
    right: "0",
    padding: "4px 10px",
    borderRadius: "12px",
    color: "white",
    fontSize: "11px",
    fontWeight: "bold",
  },

  cardDetails: {
    marginBottom: "20px",
  },

  detailItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "15px",
  },

  detailIcon: {
    fontSize: "20px",
    minWidth: "24px",
  },

  detailLabel: {
    fontSize: "11px",
    color: "#6b7280",
    margin: "0 0 2px 0",
    textTransform: "uppercase",
    fontWeight: "600",
  },

  detailValue: {
    fontSize: "14px",
    color: "#374151",
    margin: 0,
    fontWeight: "500",
  },

  distance: {
    fontSize: "12px",
    color: "#10b981",
    margin: "4px 0 0 0",
    fontWeight: "500",
  },

  contactButton: {
    width: "100%",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "12px",
    fontSize: "15px",
    fontWeight: "bold",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(220, 38, 38, 0.2)",
  },

  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },

  emptyIcon: {
    fontSize: "64px",
    display: "block",
    marginBottom: "20px",
    opacity: 0.5,
  },

  emptyText: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 10px 0",
  },

  emptySubtext: {
    fontSize: "14px",
    color: "#6b7280",
    margin: "0 0 20px 0",
  },

  resetSearchButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "bold",
    borderRadius: "10px",
    cursor: "pointer",
  },

  tipsCard: {
    backgroundColor: "#fef3c7",
    borderRadius: "12px",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "20px",
  },

  tipsIcon: {
    fontSize: "24px",
  },

  tipsText: {
    fontSize: "13px",
    color: "#92400e",
    margin: 0,
    flex: 1,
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
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
    50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.4; }
  }
  
  @keyframes gradientShift {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  
  input:focus, select:focus {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
  }
  
  button:active {
    transform: scale(0.98);
  }
  
  .donor-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;
document.head.appendChild(styleSheet);

export default SearchPage;