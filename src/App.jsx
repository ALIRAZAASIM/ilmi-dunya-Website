// // src/App.jsx
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Image";
// import InstructorSection from "./components/Instructor";
// import ApplyNowForm from "./components/ApplyNowForm";
// import Footer from "./components/Footer";
// import { Home } from "lucide-react";
// import YearPlan from "./components/YearPlan";
// import HeroSection from "./components/Hero";
// import Empower from "./components/EmpowerSection";
// import TeachWithUs from "./components/TeachWithUs";
// import KnowledgeSection from "./components/KnowledgeSection";

// function App() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <Navbar />
//       <HeroSection />
//       <YearPlan />
//       <Empower />
//       <TeachWithUs />
//       <KnowledgeSection />
//       <Footer />
//       {/* <Hero />
//       <InstructorSection />
//       <ApplyNowForm /> */}
//       {/* <YearPlan />
//       <HeroSection /> */}
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Apply from "./pages/Apply";
import React from "react";
import PurchaseCourse from "./components/Courses/PurchaseCourses";
import KnowledgeSection from "./components/KnowledgeSection";
import DashboardNavbar from "./components/StudentDashboard/Navbar";
function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/purchase" element={<PurchaseCourse />} />
        <Route path="/KnowledgeSection" element={<KnowledgeSection />} />
        <Route path="/StudentDashboard" element={<DashboardNavbar />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
