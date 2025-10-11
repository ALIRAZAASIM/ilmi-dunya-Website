// content/HelpSupportContent.jsx
import React from "react";

const HelpSupportContent = () => (
  <div className="">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-3xl font-bold text-gray-900 border-b-2 border-teal-400 inline-block pb-1">
        Help & Support
      </h2>
      <button className="bg-cyan-600 hover:bg-cyan-400 text-white font-bold py-2 px-6 shadow-md rounded">
        Contact
      </button>
    </div>

    <div className="space-y-4">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="p-4 border border-gray-200 rounded-lg shadow-sm text-gray-700 bg-white"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua?
        </div>
      ))}
    </div>
    <div className="h-20"></div>
  </div>
);

export default HelpSupportContent;
