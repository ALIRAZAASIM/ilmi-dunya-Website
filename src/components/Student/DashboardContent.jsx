// content/DashboardContent.jsx
import React from "react";

// Simplified Card for dashboard use (You might move this to Card.jsx for reuse)
const SmallCourseCard = ({
  title,
  teacher,
  time,
  buttonText = "Join",
  buttonColor = "bg-cyan-600",
}) => (
  <div className="p-4 border border-gray-200 rounded-lg shadow-sm flex flex-col space-y-2 bg-white">
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    <p className="text-sm text-gray-500">Teacher: {teacher}</p>
    <div className="w-full flex justify-between items-center mt-3 pt-2 border-t">
      <p className="text-sm text-gray-500">Starts in: {time}</p>
      <button
        className={`${buttonColor} hover:opacity-90 text-white font-bold py-1 px-4 shadow-md text-sm`}
      >
        {buttonText}
      </button>
    </div>
  </div>
);

const DashboardContent = () => (
  <div className="">
    {/* Scheduled Classes Section */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <SmallCourseCard title="Arabic Class" teacher="Ahmad Raza" time="1 Min" />
      <SmallCourseCard title="Arabic Class" teacher="Ahmad Raza" time="1 Min" />
      <SmallCourseCard
        title="Math Class"
        teacher="Afzal"
        time="5hr 1min"
        buttonColor="bg-gray-600"
      />
      <SmallCourseCard
        title="Math Class"
        teacher="Afzal"
        time="5hr 1min"
        buttonColor="bg-gray-600"
      />
    </div>
    <div className="w-full text-right mb-10">
      <a
        href="#"
        className="text-cyan-600 hover:text-cyan-800 flex items-center justify-end text-sm"
      >
        See All →
      </a>
    </div>

    {/* Due Assignments, Progress, Quizzes Section */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Due Assignments */}
      <div className="bg-white p-6 rounded-lg shadow border-l-4 border-teal-400">
        <h3 className="text-xl font-bold mb-4">Due Assignments</h3>
        <p className="text-sm font-semibold text-cyan-600">
          Tafaseer Assignment-2
        </p>
        <p className="text-xs text-gray-500 mb-4">
          To understand the core message of Tawheed (Oneness of Allah)...
        </p>
        <div className="flex justify-between items-center">
          <a href="#" className="text-cyan-600 text-sm hover:underline">
            See details
          </a>
          <button className="bg-cyan-600 text-white px-4 py-2 rounded text-sm">
            Submit
          </button>
        </div>
        <div className="text-right mt-4">
          <a href="#" className="text-gray-500 text-xs">
            See All →
          </a>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white p-6 rounded-lg shadow border-l-4 border-teal-400">
        <h3 className="text-xl font-bold mb-4">Progress</h3>
        <p className="font-semibold text-cyan-600 mb-2">Speak Arabic</p>
        <p className="text-sm text-gray-500 mb-4">
          Learn Arabic completely with your own pace.
        </p>
        <div className="w-full h-2 bg-gray-200 rounded-full mb-4">
          <div
            className="h-2 bg-teal-400 rounded-full"
            style={{ width: "40%" }}
          ></div>
        </div>
        <div className="flex justify-between items-center">
          <button className="bg-teal-400 text-white px-4 py-2 rounded text-sm">
            Start
          </button>
          <a href="#" className="text-gray-500 text-xs">
            See All →
          </a>
        </div>
      </div>

      {/* Quizzes */}
      <div className="bg-white p-6 rounded-lg shadow border-l-4 border-teal-400">
        <h3 className="text-xl font-bold mb-4">Quizzes</h3>
        <p className="font-semibold text-cyan-600 mb-2">Math Quiz</p>
        <p className="text-xs text-green-600">Correct: 8</p>
        <p className="text-xs text-red-600 mb-4">Wrong: 12</p>
        <p className="text-lg font-bold">Total - 8/20</p>
        <div className="flex justify-between items-center">
          <button className="bg-cyan-600 text-white px-4 py-2 rounded text-sm mt-4">
            Review
          </button>
          <a href="#" className="text-gray-500 text-xs">
            See All →
          </a>
        </div>
      </div>
    </div>

    <div className="h-20"></div>
  </div>
);

export default DashboardContent;
