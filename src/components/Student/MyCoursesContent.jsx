// content/MyCoursesContent.jsx
import React from "react";
// import Card from './Card'; // Import the Card helper component

// Re-defining the card structure locally for completeness, assuming you'll modularize Card.jsx later
const CourseCard = ({
  title,
  teacher,
  description,
  time,
  buttonText = "Join",
  buttonColor = "bg-cyan-600",
}) => (
  <div className="p-6 border border-gray-200 rounded-lg shadow-sm flex justify-between items-start bg-white">
    <div className="flex-1">
      <h3 className="text-xl font-bold text-cyan-600">{title}</h3>
      <p className="text-sm text-gray-500 mb-2">
        Teacher: <span className="font-semibold text-gray-700">{teacher}</span>
      </p>
      <p className="text-gray-600 text-sm max-w-2xl">{description}</p>
    </div>
    <div className="text-right ml-6">
      <p className="text-sm text-gray-500 mb-4">
        Starts in: <span className="font-semibold text-gray-800">{time}</span>
      </p>
      <button
        className={`${buttonColor} hover:opacity-90 text-white font-bold py-1 px-10 shadow-md`}
      >
        {buttonText}
      </button>
    </div>
  </div>
);

const MyCoursesContent = () => (
  <div className="">
    <div className="space-y-4">
      <CourseCard
        title="Tafseer"
        teacher="Ustadh Ahmad Khan"
        description="Explore the deeper meanings of the Quran with Tafseer classes designed to help you understand context, wisdom, and guidance from the verses..."
        time="1 Min"
      />
      <CourseCard
        title="Tajweed"
        teacher="Qari Saifullah Malik"
        description="Master the art of Quranic recitation by learning Tajweed. This course focuses on correct pronunciation, articulation, and rhythm to ensure that every word of the Quran is recited as it was revealed."
        time="1 Hr 1Min"
        buttonColor="bg-gray-600"
      />
      <CourseCard
        title="Arabic Language"
        teacher="Dr. Fatima Zohra"
        description="Build a strong foundation in Arabic grammar and vocabulary to connect deeply with Islamic texts. Learn how to read, write, and understand Arabic in a structured, step-by-step manner."
        time="2 Hr 1Min"
        buttonColor="bg-gray-600"
      />
      <CourseCard
        title="Spoken Arabic"
        teacher="Ustadh Bilal Hussain"
        description="Develop confidence in everyday communication with Spoken Arabic classes. From greetings to conversations, this course equips you with practical speaking skills to interact fluently in Arabic."
        time="3 Hr 1Min"
        buttonColor="bg-gray-600"
      />
    </div>
    <div className="h-20"></div>
  </div>
);

export default MyCoursesContent;
