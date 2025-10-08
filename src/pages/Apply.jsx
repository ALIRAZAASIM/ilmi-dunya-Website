import React from "react";
import InstructorSection from "../components/Instructor";
import ApplyNowForm from "../components/ApplyNowForm";
import Hero from "../components/Image";
import Navbar from "../components/StudentDashboard/Navbar.jsx";
function Apply() {
  return (
    <div className="apply-page">
      <Hero />
      <InstructorSection />
      <ApplyNowForm />
      <Navbar />
    </div>
  );
}

export default Apply;
