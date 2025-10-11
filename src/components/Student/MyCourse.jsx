// MyCourse.jsx (Your main layout file)
import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
// import FooterComponent from "../content/FooterComponent"; // Footer import remains commented out/removed

// 1. IMPORT ALL CONTENT COMPONENTS HERE
// Assuming you have a MyCoursesContent component to complete the routing
import DashboardContent from "./DashboardContent";
import MyCoursesContent from "./MyCoursesContent";
import MyQuizzesContent from "./MyQuizzesContent";
import MyAssignmentContent from "./MyAssignmentContent";
import HelpSupportContent from "./HelpSupportContent";

// --- Main Layout Component (Renamed to MyCourse as per your code) ---
const MyCourse = () => {
  // Start on Dashboard view for a typical application entry point
  const [activeView, setActiveView] = useState("Dashboard");
  const [profilePic, setProfilePic] = useState(null); // Handlers

  const handleProfilePicChange = (newImageUrl) => {
    setProfilePic(newImageUrl);
  }; // LOGIC: Updates state when sidebar is clicked

  const handleLinkClick = (linkName) => {
    setActiveView(linkName);
  }; // LOGIC: Renders the correct imported component based on activeView

  const renderContent = () => {
    // We use a switch statement for clean routing
    switch (activeView) {
      case "Dashboard":
        return <DashboardContent />;
      case "My Courses":
        return <MyCoursesContent />;
      case "My Quizzes":
        return <MyQuizzesContent />;
      case "My Assignment":
        return <MyAssignmentContent />;
      case "Help & Support":
        return <HelpSupportContent />;
      case "Your Experience":
        return (
          <div className="p-8">
                        <h2 className="text-2xl font-bold">Your Experience</h2> 
                      <p>This section is ready for its dedicated component.</p> 
                      <div className="h-[100vh]"></div>         {" "}
          </div>
        );
      default:
        return <div className="p-8">Content Not Found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
            {/* 1. Header component */}     {" "}
      <Header
        title={activeView}
        userProfilePic={profilePic}
        onProfilePicChange={handleProfilePicChange}
      />
            {/* 2. Main content area (Sidebar and Content) */}     {" "}
      {/* LOGIC FIX: pt-28 (112px) ensures the content starts below the fixed header */}
           {" "}
      <div className="flex">
                {/* Sidebar */}       {" "}
        <Sidebar activeLink={activeView} onLinkClick={handleLinkClick} />       {" "}
        {/* Main Content Area */}       {" "}
        <main className="flex-1 overflow-y-auto">{renderContent()}</main>     {" "}
      </div>
            {/* <FooterComponent /> -- REMOVED FROM HERE */}   
    </div>
  );
};

export default MyCourse;
