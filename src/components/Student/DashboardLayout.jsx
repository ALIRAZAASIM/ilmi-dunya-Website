import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

// --- Main Dashboard Component ---

const DashboardLayout = () => {
  // State for the currently selected link/view (e.g., "My Courses")
  const [activeView, setActiveView] = useState("My Courses");

  // State for the user's profile picture (stores a Data URL or null)
  const [profilePic, setProfilePic] = useState(null);

  // Function to handle the profile picture change from the Header
  const handleProfilePicChange = (newImageUrl) => {
    setProfilePic(newImageUrl);
    // In a real app, you would also upload this to a server here.
    console.log(
      "New Profile Picture Set:",
      newImageUrl.substring(0, 30) + "..."
    );
  };

  // Function to handle the sidebar link click
  const handleLinkClick = (linkName) => {
    setActiveView(linkName);
  };

  // A simple placeholder for the content based on the active view
  const renderContent = () => {
    if (activeView === "My Courses") {
      // Return the HTML/JSX for the courses list shown in your image
      return (
        <div className="p-2">
          {/* <h2 className="text-2xl font-bold mb-4"> {activeView}</h2> */}
          {/* Placeholder for the course list component */}
          <div className="space-y-4">
            <CourseCard
              title="Tafseer"
              teacher="Ustadh Ahmad Khan"
              description="Explore the deeper meanings of the Quran with Tafseer classes designed to help you understand context, wisdom, and guidance from the verses..."
              time="1 Min"
            />
            <CourseCard
              title="Tajweed"
              teacher="Qari Saifullah Malik"
              description="Master the art of Quranic recitation by learning Tajweed. This course focuses on correct pronunciation, articulation, and rhythm to ensure that every word of the Quran is recited as it was revealed."
              time="1 Hr 1Min"
            />
            <CourseCard
              title="Arabic Language"
              teacher="Dr.Fatima Zohra"
              description="Master the art of Quranic recitation by learning Tajweed. This course focuses on correct pronunciation, articulation, and rhythm to ensure that every word of the Quran is recited as it was revealed."
              time="1 Hr 1Min"
            />
            <CourseCard
              title="Spoken Arabic"
              teacher="ustadh Bilal Hussain"
              description="Master the art of Quranic recitation by learning Tajweed. This course focuses on correct pronunciation, articulation, and rhythm to ensure that every word of the Quran is recited as it was revealed."
              time="1 Hr 1Min"
            />
            {/* ... more cards */}
          </div>
        </div>
      );
    }
    // Return other  other links (e.g., Dashboard, My Quizzes, etc.)
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold"> {activeView}</h2>
        <p className="mt-4 text-gray-600">
          This is the view for the **{activeView}** section.
        </p>
      </div>
    );
  };

  // Placeholder Course Card Component for My Courses view
  const CourseCard = ({ title, teacher, description, time }) => (
    <div className="p-6 border border-gray-200 rounded-lg shadow-sm flex justify-between items-start">
      <div className="flex-1">
        <h3 className="text-xl font-bold text-cyan-600">{title}</h3>
        <p className="text-sm text-gray-500 mb-2">
          Teacher:{" "}
          <span className="font-semibold text-gray-700">{teacher}</span>
        </p>
        <p className="text-gray-600 text-sm max-w-2xl">{description}</p>
      </div>
      <div className="text-right ml-6">
        <p className="text-sm text-gray-500 mb-4">
          Starts in: <span className="font-semibold text-gray-800">{time}</span>
        </p>
        <button className="bg-cyan-600 hover:bg-cyan-400 text-white font-bold py-1 px-10 shadow-md">
          Join
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Header component, passing the active view title and profile state */}
      <Header
        title={activeView}
        userProfilePic={profilePic}
        onProfilePicChange={handleProfilePicChange}
      />

      {/* 2. Main content area (Sidebar and Content) */}
      <div className="flex">
        {/* Sidebar */}
        <Sidebar activeLink={activeView} onLinkClick={handleLinkClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">{renderContent()}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
// export { Header, Sidebar, DashboardLayout }; // If you put them in separate files
