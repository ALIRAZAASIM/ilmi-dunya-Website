import { Routes, Route, useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Apply from "./pages/Apply";
import React from "react";
import PurchaseCourse from "./components/Courses/PurchaseCourses";
import KnowledgeSection from "./components/KnowledgeSection";
import StudentDashboard from "./pages/StudentDashboard.jsx";
function App() {
  const location = useLocation();

  // paths where we DON’T want Navbar/Footer
  const hideNavbarPaths = ["/StudentDashboard"];

  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/purchase" element={<PurchaseCourse />} />
        <Route path="/KnowledgeSection" element={<KnowledgeSection />} />
        <Route path="/StudentDashboard" element={<StudentDashboard />} />
      </Routes>
      {/* {shouldShowNavbar && <Footer />} */}
      <Footer />
    </>
  );
}

export default App;
