// AvailableDonors.js
import React, { useState, useEffect } from 'react';

const AvailableDonors = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data simulating API response
  const mockDonors = [
    {
      id: 1,
      name: "Michael Chen",
      bloodGroup: "A+",
      phone: "+1234567890",
      distance: "2.5 miles away",
      image: null
    },
    {
      id: 2,
      name: "Sarah Johnson",
      bloodGroup: "O-",
      phone: "+1234567891",
      distance: "1.2 miles away",
      image: null
    },
    {
      id: 3,
      name: "David Williams",
      bloodGroup: "B+",
      phone: "+1234567892",
      distance: "3.8 miles away",
      image: null
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      bloodGroup: "AB+",
      phone: "+1234567893",
      distance: "0.9 miles away",
      image: null
    },
    {
      id: 5,
      name: "James Smith",
      bloodGroup: "A-",
      phone: "+1234567894",
      distance: "4.2 miles away",
      image: null
    },
    {
      id: 6,
      name: "Maria Garcia",
      bloodGroup: "O+",
      phone: "+1234567895",
      distance: "2.1 miles away",
      image: null
    },
    {
      id: 7,
      name: "Robert Brown",
      bloodGroup: "B-",
      phone: "+1234567896",
      distance: "5.0 miles away",
      image: null
    },
    {
      id: 8,
      name: "Lisa Anderson",
      bloodGroup: "AB-",
      phone: "+1234567897",
      distance: "1.8 miles away",
      image: null
    }
  ];

  useEffect(() => {
    // Simulate API fetch with delay
    const fetchDonors = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setDonors(mockDonors);
      setLoading(false);
    };

    fetchDonors();
  }, []);

  // Function to get initials from name for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Function to get random color based on name for avatar background
  const getAvatarColor = (name) => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-yellow-500',
      'bg-orange-500'
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  // Function to get blood group badge color
  const getBloodGroupColor = (bloodGroup) => {
    const colors = {
      'A+': 'bg-red-500',
      'A-': 'bg-red-600',
      'B+': 'bg-red-500',
      'B-': 'bg-red-600',
      'O+': 'bg-red-500',
      'O-': 'bg-red-600',
      'AB+': 'bg-red-500',
      'AB-': 'bg-red-600',
    };
    return colors[bloodGroup] || 'bg-red-500';
  };

  // Handle call button click
  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  // Handle SMS button click
  const handleSMS = (phone) => {
    window.location.href = `sms:${phone}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 px-5 py-5 shadow-lg">
        <h1 className="text-white text-2xl font-bold text-center tracking-wide">
          Available Donors
        </h1>
      </div>

      {/* Main Content */}
      <div className="px-4 py-5">
        {/* Donor Count */}
        {!loading && donors.length > 0 && (
          <div className="mb-4 px-1">
            <p className="text-sm text-gray-500 font-medium">
              {donors.length} Donors Available
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 border-4 border-red-200 border-t-red-500 rounded-full animate-spin"></div>
            <p className="mt-5 text-gray-500 font-medium">Loading donors...</p>
          </div>
        )}

        {/* Donors List */}
        {!loading && (
          <div className="space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto pb-4">
            {donors.map((donor) => (
              <div
                key={donor.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-4 active:scale-[0.99]"
              >
                <div className="flex items-start gap-4">
                  {/* Profile Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full ${getAvatarColor(donor.name)} flex items-center justify-center shadow-md`}>
                      <span className="text-white font-bold text-xl">
                        {getInitials(donor.name)}
                      </span>
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg truncate">
                          {donor.name}
                        </h3>
                        <p className="text-gray-500 text-sm mt-1">
                          📍 {donor.distance}
                        </p>
                      </div>

                      {/* Blood Group Badge */}
                      <div className={`${getBloodGroupColor(donor.bloodGroup)} rounded-full w-14 h-14 flex items-center justify-center shadow-sm flex-shrink-0`}>
                        <span className="text-white font-extrabold text-lg">
                          {donor.bloodGroup}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-4">
                      {/* Call Button */}
                      <button
                        onClick={() => handleCall(donor.phone)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-sm font-medium"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>Call</span>
                      </button>

                      {/* SMS Button */}
                      <button
                        onClick={() => handleSMS(donor.phone)}
                        className="flex-1 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-sm font-medium"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>SMS</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && donors.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-gray-400 text-lg">No donors available</p>
          </div>
        )}
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AvailableDonors;