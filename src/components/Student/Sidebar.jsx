import React from "react";

// --- Sidebar Component ---

const Sidebar = ({ activeLink, onLinkClick }) => {
  const navLinks = [
    "Dashboard",
    "My Courses",
    "My Quizzes",
    "My Assignment",
    "Your Experience",
    "Help & Support",
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen pt-4">
      <nav className="space-y-1">
        {navLinks.map((link) => (
          <button
            key={link}
            onClick={() => onLinkClick(link)}
            className={`w-full text-left px-6 py-3 text-base font-bold transition duration-150 ease-in-out 
                            ${
                              activeLink === link
                                ? "bg-gray-100 text-gray-900 border-l-4 border-teal-400"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            }`}
          >
            {link}
          </button>
        ))}
      </nav>
    </div>
  );
};
export default Sidebar;
