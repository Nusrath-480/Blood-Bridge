import React from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapPage() {
  const navigate = useNavigate();

  const donors = [
    {
      id: 1,
      name: "Rahul Sharma",
      blood: "A+",
      position: [17.3850, 78.4867],
      phone: "+91 98765 43210",
      distance: "0.5 km",
      urgency: "high",
      age: 28,
      lastDonated: "2 months ago",
      locality: "MG Road"
    },
    {
      id: 2,
      name: "Ayesha Khan",
      blood: "B+",
      position: [17.3950, 78.4967],
      phone: "+91 98765 43211",
      distance: "1.2 km",
      urgency: "medium",
      age: 24,
      lastDonated: "1 month ago",
      locality: "Indiranagar"
    },
    {
      id: 3,
      name: "Imran Ali",
      blood: "O+",
      position: [17.3750, 78.4767],
      phone: "+91 98765 43212",
      distance: "0.8 km",
      urgency: "low",
      age: 32,
      lastDonated: "3 months ago",
      locality: "Koramangala"
    },
    {
      id: 4,
      name: "Priya Patel",
      blood: "AB+",
      position: [17.3900, 78.4800],
      phone: "+91 98765 43213",
      distance: "1.5 km",
      urgency: "medium",
      age: 26,
      lastDonated: "1 week ago",
      locality: "Jayanagar"
    },
    {
      id: 5,
      name: "Vikram Singh",
      blood: "O-",
      position: [17.3800, 78.4900],
      phone: "+91 98765 43214",
      distance: "0.3 km",
      urgency: "high",
      age: 35,
      lastDonated: "Just now",
      locality: "HSR Layout"
    },
    {
      id: 6,
      name: "Neha Gupta",
      blood: "B-",
      position: [17.3880, 78.4750],
      phone: "+91 98765 43215",
      distance: "0.9 km",
      urgency: "low",
      age: 29,
      lastDonated: "2 weeks ago",
      locality: "Koramangala"
    },
    {
      id: 7,
      name: "Rajesh Kumar",
      blood: "A-",
      position: [17.3920, 78.4850],
      phone: "+91 98765 43216",
      distance: "1.1 km",
      urgency: "medium",
      age: 41,
      lastDonated: "1 month ago",
      locality: "Indiranagar"
    }
  ];

  // Calculate statistics for pie chart
  const getBloodGroupStats = () => {
    const stats = {};
    donors.forEach(donor => {
      stats[donor.blood] = (stats[donor.blood] || 0) + 1;
    });
    return stats;
  };

  const getLocalityStats = () => {
    const stats = {};
    donors.forEach(donor => {
      stats[donor.locality] = (stats[donor.locality] || 0) + 1;
    });
    return stats;
  };

  const getUrgencyStats = () => {
    const stats = { high: 0, medium: 0, low: 0 };
    donors.forEach(donor => {
      stats[donor.urgency]++;
    });
    return stats;
  };

  const bloodGroupStats = getBloodGroupStats();
  const localityStats = getLocalityStats();
  const urgencyStats = getUrgencyStats();

  // Colors for pie chart segments
  const colors = {
    'A+': '#dc2626',
    'A-': '#ef4444',
    'B+': '#f97316',
    'B-': '#fbbf24',
    'O+': '#10b981',
    'O-': '#059669',
    'AB+': '#8b5cf6',
    'AB-': '#a78bfa',
    'MG Road': '#dc2626',
    'Indiranagar': '#f97316',
    'Koramangala': '#10b981',
    'Jayanagar': '#8b5cf6',
    'HSR Layout': '#ec4899',
    'high': '#dc2626',
    'medium': '#f97316',
    'low': '#10b981'
  };

  const getColor = (urgency) => {
    if (urgency === "high") return "#dc2626";
    if (urgency === "medium") return "#f97316";
    return "#10b981";
  };

  const getUrgencyText = (urgency) => {
    if (urgency === "high") return "🚨 High Priority";
    if (urgency === "medium") return "⚠️ Medium Priority";
    return "✅ Available Now";
  };

  const handleContact = (donor) => {
    alert(`📞 Connecting you with ${donor.name}\nPhone: ${donor.phone}\n\nThank you for saving lives! 🩸`);
  };

  // Simple Pie Chart Component
  const PieChart = ({ data, title, colors }) => {
    const total = Object.values(data).reduce((a, b) => a + b, 0);
    let currentAngle = 0;
    
    const segments = Object.entries(data).map(([label, value], index) => {
      const angle = (value / total) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      currentAngle = endAngle;
      
      // Calculate SVG arc path
      const startRad = (startAngle - 90) * Math.PI / 180;
      const endRad = (endAngle - 90) * Math.PI / 180;
      const x1 = 100 + 80 * Math.cos(startRad);
      const y1 = 100 + 80 * Math.sin(startRad);
      const x2 = 100 + 80 * Math.cos(endRad);
      const y2 = 100 + 80 * Math.sin(endRad);
      const largeArc = angle > 180 ? 1 : 0;
      
      const pathData = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;
      
      return { label, value, pathData, color: colors[label] || `hsl(${index * 45}, 70%, 50%)` };
    });

    return (
      <div style={styles.chartContainer}>
        <h3 style={styles.chartTitle}>{title}</h3>
        <div style={styles.chartWrapper}>
          <svg width="220" height="220" viewBox="0 0 200 200">
            {segments.map((segment, idx) => (
              <path
                key={idx}
                d={segment.pathData}
                fill={segment.color}
                stroke="white"
                strokeWidth="2"
                style={{ transition: "all 0.3s ease", cursor: "pointer" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.opacity = "0.8";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.opacity = "1";
                }}
              />
            ))}
            <circle cx="100" cy="100" r="40" fill="white" />
            <text x="100" y="95" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1f2937">
              Total
            </text>
            <text x="100" y="115" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#dc2626">
              {total}
            </text>
          </svg>
          <div style={styles.chartLegend}>
            {segments.map((segment, idx) => (
              <div key={idx} style={styles.legendItem}>
                <div style={{ ...styles.legendColor, backgroundColor: segment.color }}></div>
                <span style={styles.legendLabel}>{segment.label}</span>
                <span style={styles.legendValue}>{segment.value} ({Math.round((segment.value/total)*100)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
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
        <span style={{ ...styles.floatingIcon, top: "10%", left: "5%", animationDelay: "0s" }}>📍</span>
        <span style={{ ...styles.floatingIcon, top: "15%", right: "8%", animationDelay: "1s" }}>🩸</span>
        <span style={{ ...styles.floatingIcon, bottom: "20%", left: "10%", animationDelay: "2s" }}>📊</span>
        <span style={{ ...styles.floatingIcon, top: "70%", right: "12%", animationDelay: "0.5s" }}>❤️</span>
      </div>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.iconWrapper}>
            <span style={styles.headerIcon}>📍</span>
          </div>
          <div>
            <h1 style={styles.title}>Find Nearby Donors</h1>
            <p style={styles.subtitle}>Showing donors within 5km radius</p>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={styles.statsBar}>
        <div style={styles.statItem}>
          <span style={styles.statIcon}>🩸</span>
          <div>
            <p style={styles.statNumber}>{donors.length}</p>
            <p style={styles.statLabel}>Total Donors</p>
          </div>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statIcon}>🚨</span>
          <div>
            <p style={styles.statNumber}>{donors.filter(d => d.urgency === "high").length}</p>
            <p style={styles.statLabel}>High Priority</p>
          </div>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statIcon}>⭐</span>
          <div>
            <p style={styles.statNumber}>24/7</p>
            <p style={styles.statLabel}>Available</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div style={styles.chartsSection}>
        <div style={styles.chartsGrid}>
          <PieChart data={bloodGroupStats} title="🩸 Donors by Blood Group" colors={colors} />
          <PieChart data={localityStats} title="📍 Donors by Locality" colors={colors} />
          <PieChart data={urgencyStats} title="⚠️ Donors by Urgency" colors={colors} />
        </div>
      </div>

      {/* Map Container */}
      <div style={styles.mapContainer}>
        <div style={styles.mapHeader}>
          <span style={styles.mapIcon}>🗺️</span>
          <span>Interactive Map</span>
        </div>
        <div style={styles.mapBox}>
          <MapContainer
            center={[17.3850, 78.4867]}
            zoom={13}
            style={{ height: "100%", width: "100%", borderRadius: "15px" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {donors.map((donor) => (
              <CircleMarker
                key={donor.id}
                center={donor.position}
                radius={14}
                fillColor={getColor(donor.urgency)}
                color={getColor(donor.urgency)}
                fillOpacity={0.7}
                weight={3}
                opacity={0.8}
              >
                <Popup>
                  <div style={styles.popupContent}>
                    <div style={styles.popupHeader}>
                      <span style={styles.popupAvatar}>👤</span>
                      <div>
                        <h3 style={styles.popupName}>{donor.name}</h3>
                        <div style={{ ...styles.urgencyBadge, backgroundColor: getColor(donor.urgency) }}>
                          {getUrgencyText(donor.urgency)}
                        </div>
                      </div>
                    </div>
                    <div style={styles.popupDetails}>
                      <p><span style={styles.popupIcon}>🩸</span> Blood Group: <strong>{donor.blood}</strong></p>
                      <p><span style={styles.popupIcon}>📍</span> Distance: <strong>{donor.distance}</strong></p>
                      <p><span style={styles.popupIcon}>🏘️</span> Locality: <strong>{donor.locality}</strong></p>
                      <p><span style={styles.popupIcon}>📞</span> Phone: <strong>{donor.phone}</strong></p>
                      <p><span style={styles.popupIcon}>🎂</span> Age: <strong>{donor.age} years</strong></p>
                      <p><span style={styles.popupIcon}>📅</span> Last Donated: <strong>{donor.lastDonated}</strong></p>
                    </div>
                    <button
                      style={styles.contactButton}
                      onClick={() => handleContact(donor)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.backgroundColor = '#b91c1c';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.backgroundColor = '#dc2626';
                      }}
                    >
                      📞 Contact Donor
                    </button>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Donor List Summary */}
      <div style={styles.donorListContainer}>
        <h3 style={styles.donorListTitle}>📋 Nearby Donors List</h3>
        <div style={styles.donorList}>
          {donors.map((donor) => (
            <div 
              key={donor.id} 
              style={styles.donorCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <div style={styles.donorCardLeft}>
                <div style={{ ...styles.donorBadge, backgroundColor: getColor(donor.urgency) }}>
                  {donor.blood}
                </div>
                <div>
                  <p style={styles.donorName}>{donor.name}</p>
                  <p style={styles.donorDistance}>📍 {donor.distance} • 🏘️ {donor.locality}</p>
                </div>
              </div>
              <button 
                style={styles.donorContactBtn}
                onClick={() => handleContact(donor)}
              >
                Contact
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Map Legend */}
      <div style={styles.mapLegend}>
        <div style={styles.legendItem}>
          <div style={{ ...styles.legendColor, backgroundColor: "#dc2626" }}></div>
          <span>High Priority (Need urgently)</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{ ...styles.legendColor, backgroundColor: "#f97316" }}></div>
          <span>Medium Priority</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{ ...styles.legendColor, backgroundColor: "#10b981" }}></div>
          <span>Available Now</span>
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
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    padding: "20px",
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

  statsBar: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "20px",
  },

  statItem: {
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  statIcon: {
    fontSize: "30px",
  },

  statNumber: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#dc2626",
    margin: 0,
  },

  statLabel: {
    fontSize: "11px",
    color: "#6b7280",
    margin: "4px 0 0 0",
  },

  chartsSection: {
    position: "relative",
    zIndex: 2,
    marginBottom: "20px",
  },

  chartsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },

  chartContainer: {
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  chartTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 15px 0",
    textAlign: "center",
  },

  chartWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
  },

  chartLegend: {
    width: "100%",
  },

  mapContainer: {
    position: "relative",
    zIndex: 2,
    marginBottom: "20px",
  },

  mapHeader: {
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px 15px 0 0",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: "bold",
    color: "#1f2937",
  },

  mapIcon: {
    fontSize: "20px",
  },

  mapBox: {
    height: "400px",
    borderRadius: "0 0 15px 15px",
    overflow: "hidden",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  },

  popupContent: {
    minWidth: "250px",
    padding: "5px",
  },

  popupHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
    paddingBottom: "10px",
    borderBottom: "2px solid #fee2e2",
  },

  popupAvatar: {
    fontSize: "40px",
  },

  popupName: {
    fontSize: "16px",
    fontWeight: "bold",
    margin: 0,
    color: "#1f2937",
  },

  urgencyBadge: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: "12px",
    color: "white",
    fontSize: "10px",
    fontWeight: "bold",
    marginTop: "5px",
  },

  popupDetails: {
    marginBottom: "10px",
  },

  popupIcon: {
    marginRight: "8px",
  },

  contactButton: {
    width: "100%",
    padding: "8px",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },

  donorListContainer: {
    position: "relative",
    zIndex: 2,
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  donorListTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 15px 0",
  },

  donorList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxHeight: "300px",
    overflowY: "auto",
  },

  donorCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },

  donorCardLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  donorBadge: {
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "bold",
    color: "white",
  },

  donorName: {
    fontWeight: "bold",
    margin: 0,
    color: "#1f2937",
  },

  donorDistance: {
    fontSize: "11px",
    margin: "4px 0 0 0",
    color: "#6b7280",
  },

  donorContactBtn: {
    padding: "8px 15px",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },

  mapLegend: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "15px",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    marginBottom: "20px",
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "12px",
    color: "#374151",
  },

  legendColor: {
    width: "20px",
    height: "20px",
    borderRadius: "4px",
  },

  legendLabel: {
    fontSize: "13px",
    color: "#374151",
  },

  legendValue: {
    fontSize: "13px",
    fontWeight: "bold",
    color: "#dc2626",
    marginLeft: "10px",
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

// Add animations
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
  
  .chart-container, .map-container, .donor-list-container {
    animation: slideIn 0.5s ease-out;
  }
`;
document.head.appendChild(styleSheet);

export default MapPage;