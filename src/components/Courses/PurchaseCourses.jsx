import React from "react";
import arabicadult from "../../assets/arabicadult.webp";

const courses = [1, 2, 3, 4];

const PurchaseCourses = () => {
  return (
    <div className="px-8 py-12 bg-white font-sans">
      <h2 className="text-3xl font-bold mb-8">Purchase Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {courses.map((_, index) => (
          <div key={index} className=" bg-blue-50 shadow-sm overflow-hidden">
            <img
              src={arabicadult}
              alt="Arabic Course"
              className="w-full h-40 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-sm font-bold mb-12 text-black">
                The Arabic Course
              </h3>
              <p className="text-xl font-bold text-sky-500 mb-2">6000/-PKR</p>
              <button className="bg-cyan-900 text-white text-sm font-semibold py-2 px-10  hover:bg-cyan-800 transition">
                BUY
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PurchaseCourses;
