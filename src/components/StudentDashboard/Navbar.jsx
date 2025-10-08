import React from "react";
function Navbar() {
  return (
    <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <h1 className="text-2xl font-bold">
          <span className="text-teal-400">ILMI</span> DUNYA
        </h1>
      </div>

      {/* Right: Icons + User */}
      <div className="flex items-center space-x-6">
        {/* Notification Bell */}
        <button className="relative">
          <span className="material-icons">notifications</span>
        </button>

        {/* User Dropdown */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <span className="material-icons">account_circle</span>
          <span>User</span>
          <span className="material-icons text-sm">arrow_drop_down</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
