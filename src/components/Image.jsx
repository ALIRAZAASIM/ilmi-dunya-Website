// Hero.jsx
import React from "react";
export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[90vh] flex items-center"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/667834844/photo/dedication-and-technology-essential-for-getting-her-tasks-done.jpg?s=612x612&w=0&k=20&c=nhNrU--Fz-C5jQMmSV5LU_yra9AQ63nD72OLwK1txRo=')",
      }} // 👉 replace with your image
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text Content */}
      <div className="relative z-10 max-w-4xl px-6 lg:px-20">
        <h1 className="text-4xl md:text-5xl font-extrabold font-['Montserrat'] leading-tight text-white">
          <span className="text-cyan-700">Teach</span>{" "}
          <span className="text-white">with Us</span>
        </h1>
        <p className="mt-6 text-lg text-gray-200 font-['Poppins'] max-w-md">
          Join our community of esteemed instructors and make a positive impact
          on Muslim competency globally.
        </p>
      </div>
    </section>
  );
}
