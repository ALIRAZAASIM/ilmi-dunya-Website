import React, { useState, useRef } from "react";

// --- Icon Components (same as before) ---

const BellIcon = ({ className = "w-6 h-6 text-white" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 00-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 01-6 0v-1m6 0H9"
    />
  </svg>
);

// We'll use a simple circle for the main navbar user icon
const UserCircleIcon = ({
  className = "w-8 h-8 text-white rounded-full border border-white",
}) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

// --- Header Component ---

const Header = ({ title, userProfilePic, onProfilePicChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const fileInputRef = useRef(null);

  const handleProfileClick = () => {
    // Optionally open the dropdown for other options, or directly open file input
    // Let's directly open the file input for a quick change action
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Pass the Data URL of the new image up to the parent component
        onProfilePicChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <nav>
      {/* Primary Header/Navbar */}
      <div className="bg-black shadow-md">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Dynamic Title */}
            <div className="flex-shrink-0 flex items-center">
              <h1 className="font-['Montserrat'] font-extrabold text-4xl text-white">
                I<span className="text-cyan-600">L</span>M
                <span className="text-cyan-600">I</span> DUNYA
              </h1>
            </div>

            {/* Icons and User Menu */}
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <button
                className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none"
                aria-label="Notifications"
              >
                <BellIcon />
              </button>

              {/* User Dropdown/Profile Button */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center text-sm font-medium text-white hover:text-gray-300 focus:outline-none"
                  aria-expanded={isDropdownOpen}
                >
                  {userProfilePic ? (
                    <img
                      src={userProfilePic}
                      alt="User Profile"
                      className="w-8 h-8 rounded-full border border-white object-cover"
                    />
                  ) : (
                    <UserCircleIcon />
                  )}
                  <span className="ml-2 mr-1">User</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDropdownOpen ? "transform rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                    <button
                      onClick={handleProfileClick}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Upload Profile Picture
                    </button>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Settings
                    </a>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign out
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation/Tab Bar - Dynamically shows the current view title */}
      <div className="flex  border-gray-200">
        {/* User Tab (Left Sidebar-like appearance - static) */}
        <div className="w-64 flex items-center px-4 py-3 bg-gray-700">
          {userProfilePic ? (
            <img
              src={userProfilePic}
              alt="User Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-green-300 flex items-center justify-center text-white">
              <UserCircleIcon className="w-5 h-5 text-white stroke-2" />
            </div>
          )}
          <span className="ml-3 text-lg font-medium text-white">User</span>
        </div>

        {/* Main Content Title */}
        <div className="flex-1 px-4 py-3 flex items-center">
          <h1 className="text-3xl font-bold text-gray-900 border-b-2 border-cyan-600 inline-block pb-1">
            {title}
          </h1>
          {/* The blue underline for 'My Courses' from the image */}
          {title === "My Courses" && (
            <div className="absolute top-0 left-0 w-full"></div>
          )}
        </div>
      </div>

      {/* Hidden File Input for Profile Picture Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
    </nav>
  );
};
export default Header;
