import React from "react";
import studentImg from "../assets/student.jpg"; // adjust path if needed
import { Link } from "react-router-dom";
const HeroSection = () => {
  return (
    <div
      className="relative text-white px-6 md:px-12 py-12 min-h-[85vh]"
      style={{
        backgroundColor: "#005662",
      }}
    >
      {/* Background image on right */}
      <div
        className="absolute top-10 right-0 bottom-10 w-full md:w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: `url(${studentImg})`,
        }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute top-0 right-0 bottom-0 w-full md:w-1/2 bg-[#005662] opacity-80"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto flex flex-col justify-center md:h-96">
        <div className="w-full md:w-[70%] lg:w-[65%] xl:w-[60%] mt-20">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal mb-8 leading-snug">
            Learn <span className="font-bold">Anytime, Anywhere</span> with{" "}
            <span className="font-bold">ILMI DUNYA</span>
          </h2>
          {/* Paragraph */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-6 font-normal">
            Empower your future with expert-led online courses designed to fit
            your goals. From technology and business to personal development,
            Ilmi Dunya makes quality education accessible for everyone —
            anytime, anywhere.
          </p>
          {/* Button */}
          <Link to="/apply">
            <button className="mt-8 px-8 py-3 border-2 border-black font-bold text-white hover:bg-white hover:text-[#005662] transition w-fit">
              Start Learning
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
