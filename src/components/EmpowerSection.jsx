import React from "react";
import { ArrowUpRight } from "lucide-react";
import empowerimg from "../assets/empowerimg.webp";

export default function EmpowerSection() {
  return (
    <section className="w-full bg-white py-10 px-6 md:px-16">
      <div className="mx-auto grid md:grid-cols-2 gap-10 items-start relative">
        {/* LEFT: background image */}
        <div
          className="h-[300px] md:h-[620px] "
          style={{
            backgroundImage: `url(${empowerimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* RIGHT CONTENT */}
        <div className="flex flex-col relative -ml-2 md:-ml-20 mt-2">
          {/* Heading */}
          <h2 className="text-gray-800 text-2xl md:text-3xl font-extrabold">
            Empower Your Future With <br />
            <span className="text-cyan-600 font-extrabold text-4xl md:text-6xl">
              ILMI DUNYA
              <hr className="w-20 border-2 mt-5 text-black" />
            </span>
          </h2>

          {/* Paragraph */}
          <p className="mt-4 text-gray-600 leading-relaxed max-w-lg text-sm md:text-base">
            Take your learning journey to the next level with expert-led online
            courses tailored for growth and success. Whether you want to
            strengthen your academics, advance your career, or explore new
            languages, Ilmi Dunya gives you the tools to thrive.
          </p>

          {/* Course cards */}
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="bg-gray-100 shadow-md  p-5 transition transform duration-200 hover:shadow-lg hover:scale-[1.02]">
              <h3 className="text-cyan-700 font-extrabold text-lg md:text-2xl">
                Academic Courses
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Build strong knowledge foundations.
              </p>
              <button className="mt-3 text-black flex items-center gap-1 font-bold hover:underline">
                Book Now <ArrowUpRight size={16} />
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-100 shadow-md  p-5 transition transform duration-200 hover:shadow-lg hover:scale-[1.02]">
              <h3 className="text-cyan-700 font-extrabold text-lg md:text-2xl">
                Career Skills
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Gain skills for career growth.
              </p>
              <button className="mt-3 text-black flex items-center gap-1 font-bold hover:underline">
                Book Now <ArrowUpRight size={16} />
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-100 shadow-md  p-5 transition transform duration-200 hover:shadow-lg hover:scale-[1.02] ">
              <h3 className="text-cyan-700 font-extrabold text-lg md:text-2xl">
                Community & Events
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Learn, connect, and expand horizons.
              </p>
              <button className="mt-3 text-black flex items-center gap-1 font-bold hover:underline">
                Book Now <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
