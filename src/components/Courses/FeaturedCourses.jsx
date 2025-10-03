import React from "react";
import arabicadult from "../../assets/arabicadult.webp"; // ✅ Correct import

const courses = [1, 2, 3, 4];

const FeaturedCourses = () => {
  return (
    <div className="px-8 py-12 bg-white font-sans">
      <h2 className="text-3xl font-bold mb-8">Featured Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {courses.map((_, index) => (
          <div
            key={index}
            className="bg-white border rounded-md shadow-sm overflow-hidden"
          >
            <img
              src={arabicadult}
              alt="Arabic Course"
              className="w-full h-40 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-sm font-bold mb-12">The Arabic Course</h3>
              <p className="text-xl font-bold text-cyan-600 mb-4">6000/Month</p>
              <button className="bg-cyan-800 text-white text-sm font-bold py-2 px-4  hover:bg-cyan-700">
                Reserve Spot
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCourses;
