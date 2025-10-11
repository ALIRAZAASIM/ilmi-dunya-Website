// content/MyQuizzesContent.jsx
import React from "react";

// Re-defining for this component for completeness
const QuizCard = ({
  title,
  status,
  correct,
  incorrect,
  total,
  remarks,
  buttonColor = "bg-gray-600",
}) => (
  <div className="p-6 border border-gray-200 rounded-lg shadow-sm flex flex-col bg-white">
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-xl font-bold text-cyan-600">{title}</h3>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full ${
          status === "Pass"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {status}
      </span>
    </div>

    <div className="text-sm mt-1 mb-3">
      <span className="text-green-600 font-semibold">Correct: {correct}</span>
      <span className="text-red-600 font-semibold ml-4">
        Incorrect: {incorrect}
      </span>
      <p className="text-gray-500">Total Questions: {total}</p>
    </div>

    <p className="text-gray-600 text-sm max-w-4xl">
      <span className="font-semibold">Remark:</span> {remarks}
    </p>

    <div className="mt-4 flex justify-end">
      <button
        className={`${buttonColor} hover:opacity-90 text-white font-bold py-1 px-10 shadow-md`}
      >
        Review
      </button>
    </div>
  </div>
);

const MyQuizzesContent = () => (
  <div className="">
    <div className="space-y-6">
      <QuizCard
        title="Tafseer Quiz"
        status="Pass"
        correct={12}
        incorrect={8}
        total={20}
        remarks="Fair attempt. Focus more on grammar and vocabulary building to improve accuracy."
        buttonColor="bg-cyan-600"
      />
      <QuizCard
        title="Tajweed Quiz"
        status="Fail"
        correct={12}
        incorrect={8}
        total={20}
        remarks="Fair attempt. Focus more on grammar and vocabulary building to improve accuracy."
        buttonColor="bg-gray-600"
      />
    </div>
    <div className="h-20"></div>
  </div>
);

export default MyQuizzesContent;
