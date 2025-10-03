import React from "react";
import Hero from "../components/Hero";
import YearPlan from "../components/YearPlan";
import KnowledgeSection from "../components/KnowledgeSection";
import EmpowerSection from "../components/EmpowerSection";
import TeachWithUs from "../components/TeachWithUs";
import FeaturedCourses from "../components/Courses/FeaturedCourses";
import PurchaseCourses from "../components/Courses/PurchaseCourses";

function Home() {
  return (
    <>
      <Hero />
      <YearPlan />
      <KnowledgeSection />
      <FeaturedCourses />
      <PurchaseCourses />
      <EmpowerSection />
      <TeachWithUs />
    </>
  );
}

export default Home;
