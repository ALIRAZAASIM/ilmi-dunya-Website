import React from "react";
import InstructorSection from "../components/Instructor";
import ApplyNowForm from "../components/ApplyNowForm";
import Hero from "../components/Image";
function Apply() {
  return (
    <div className="apply-page">
      <Hero />
      <InstructorSection />
      <ApplyNowForm />
    </div>
  );
}

export default Apply;
