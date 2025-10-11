// content/MyAssignmentContent.jsx
import React from "react";
// import Card from './Card'; // Assuming a reusable Card is imported

// Re-defining for this component for completeness
const AssignmentCard = ({
  title,
  teacher,
  description,
  time,
  buttonText,
  buttonColor = "bg-cyan-600",
  remarks = null,
}) => (
  <div
    className={`p-6 border border-gray-200 rounded-lg shadow-sm bg-white ${
      remarks ? "bg-gray-50" : ""
    }`}
  >
    <div className="flex justify-between items-start mb-2">
      <div>
        <h3 className="text-xl font-bold text-cyan-600">{title}</h3>
        <p className="text-sm text-gray-500">
          Teacher:{" "}
          <span className="font-semibold text-gray-700">{teacher}</span>
        </p>
      </div>
      {time && (
        <p className="text-sm text-gray-500">
          {buttonText === "Submit"
            ? "Due Date: 00/00/00"
            : `Starts in: ${time}`}
        </p>
      )}
    </div>

    <p className="text-gray-600 text-sm max-w-4xl mt-1">{description}</p>

    {remarks && (
      <div className="mt-3 p-3 bg-blue-50 border-l-4 border-blue-400">
        <span className="font-bold text-sm text-blue-700">Remarks: </span>
        <span className="text-sm text-blue-600">{remarks}</span>
      </div>
    )}

    <div className="mt-4 flex justify-end">
      {buttonText && (
        <button
          className={`${buttonColor} hover:opacity-90 text-white font-bold py-1 px-10 shadow-md`}
        >
          {buttonText}
        </button>
      )}
    </div>
  </div>
);

const MyAssignmentContent = () => (
  <div className="">
    <div className="space-y-6 mb-12">
      <AssignmentCard
        title="Tafseer Assignments-2"
        teacher="Ustadh Ahmad Khan"
        description="To understand the core message of Tawheed (Oneness of Allah) as explained in Surah Al-Ikhlas and create a documentation"
        buttonText="Submit"
      />
      <AssignmentCard
        title="Tafseer"
        teacher="Ustadh Ahmad Khan"
        description="Explore the deeper meanings of the Qur'an with Tafseer classes designed to help you understand context, wisdom, and guidance from the verses."
        time="1 Min"
        buttonText="Join"
        buttonColor="bg-gray-600"
      />
    </div>

    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-teal-400 inline-block pb-1">
      Submitted Assignments
    </h2>

    <div className="space-y-6">
      <AssignmentCard
        title="Tafseer Assignments-2"
        teacher="Ustadh Ahmad Khan"
        description="To understand the core message of Tawheed (Oneness of Allah) as explained in Surah Al-Ikhlas..."
        remarks="Solid effort – you understand the core concepts well, but review the application examples and practice problem areas to improve accuracy; recommend revisiting Chapters 2–4 and doing short daily practice."
        buttonText={null}
      />
    </div>
    <div className="h-20"></div>
  </div>
);

export default MyAssignmentContent;
