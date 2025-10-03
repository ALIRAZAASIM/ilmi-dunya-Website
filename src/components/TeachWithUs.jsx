import React from "react";
import teacherImg from "../assets/teacherimg.webp";
import { Link } from "react-router-dom";
export default function TeachWithUs() {
  return (
    <section
      className="w-full py-12 px-4 md:px-16 overflow-visible"
      style={{
        backgroundColor: "#3c7681",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-start gap-6 relative">
        {/* LEFT IMAGE */}
        <div className="relative z-10 md:pl-4">
          <img
            src={teacherImg}
            alt="Teach with us"
            className="block max-h-[360px] md:max-h-[520px] object-contain object-top -mt-10 md:-mt-20"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative text-left text-black">
          <div className="relative text-white -ml-4 md:-ml-16">
            {/* Faded background word */}
            <h1 className="absolute left-0 text-[60px] md:text-[100px] font-bold text-white opacity-10 select-none leading-none">
              TEACH
            </h1>

            {/* Title */}
            <h2 className="text-black font-extrabold text-3xl md:text-4xl relative z-20 mt-6">
              Teach With us
              <hr className="w-14 border-2 mt-5 text-black" />
            </h2>

            {/* Paragraph */}
            <p className="mt-3 text-gray-200 font-normal text-sm md:text-base leading-relaxed relative z-20 max-w-[560px]">
              At Ilmi Dunya Open Source Academy, we believe in sharing knowledge
              without barriers, and we’re inviting passionate teachers from
              diverse fields to become part of our growing team. By joining us,
              you’ll have the opportunity to contribute to an open learning
              environment, inspire curious minds, and collaborate with
              like-minded educators who are dedicated to making quality
              education accessible to everyone.
            </p>

            {/* CTA */}
            <div className="mt-8">
              <Link to="/Apply">
                <button className="inline-block bg-black text-white text-sm font-semibold px-8 py-3 shadow-md hover:bg-cyan-800 transition tracking-wide">
                  Join Us !
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
