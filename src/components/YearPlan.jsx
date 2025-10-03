import React from "react";

const YearPlan = () => {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT: Big Title */}
        <div className="text-center md:text-left">
          <h1 className="font-bold leading-tight">
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-8xl text-black">
              THE
            </span>
            <span className="block text-cyan-800 text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] font-extrabold">
              100
            </span>
            <span className="block text-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Year Plan
            </span>
          </h1>
        </div>

        {/* RIGHT: Paragraph */}
        <div>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 font-normal text-left leading-relaxed">
            At <span className="font-semibold">Ilmi Dunya</span>, we envision
            the next hundred years as a journey of growth, innovation, and
            impact. In the coming decades, we aim to expand globally, integrate
            advanced technologies like AI and VR for personalized learning, and
            establish our own accredited online university. Over time, we will
            build research hubs, fund scholarships for underprivileged learners,
            and create a self-sustaining education ecosystem. Our ultimate goal
            is to make quality learning accessible to everyone,
            everywhere—leaving behind a legacy of empowered generations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default YearPlan;
