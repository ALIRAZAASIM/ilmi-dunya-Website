import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogIn } from "lucide-react"; // Icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const options = {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setTime(formatter.format(new Date()));
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="bg-black text-white">
      {/* Top bar */}
      <div className="hidden md:flex justify-between items-center px-6 py-2 text-sm border-b border-gray-700">
        <span>+92-123-4567890</span>
        <span>youremail@gmail.com</span>
        <span>Time Zone: Asia/Karachi | {time}</span>
        <Link
          to="/Apply"
          className="flex items-center gap-1 hover:text-teal-400"
        >
          <LogIn size={18} />
          <span>Log In / Register</span>
        </Link>
      </div>

      {/* Main navbar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <h1 className="font-['Montserrat'] font-extrabold text-4xl">
            I<span className="text-cyan-600">L</span>M
            <span className="text-cyan-600">I</span> DUNYA
          </h1>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 font-medium">
          <Link to="/" className="hover:text-cyan-600">
            Home
          </Link>
          <Link to="/apply" className="hover:text-cyan-600">
            Apply
          </Link>
          <Link to="/coaching" className="hover:text-cyan-600">
            Coaching
          </Link>
          <Link to="/purchase" className="hover:text-cyan-600">
            Purchase
          </Link>
          <Link to="/about" className="hover:text-cyan-600">
            About Us
          </Link>
          <Link
            to="/apply"
            className="border-2 border-cyan-600 hover:text-cyan-600 px-4 py-2"
          >
            Start Learning
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-start gap-4 px-6 pb-4 bg-black border-t border-gray-700">
          <Link to="/" className="hover:text-teal-400">
            Home
          </Link>
          <Link to="/apply" className="hover:text-teal-400">
            Apply
          </Link>
          <Link to="/coaching" className="hover:text-teal-400">
            Coaching
          </Link>
          <Link to="/purchase" className="hover:text-teal-400">
            Purchase
          </Link>
          <Link to="/about" className="hover:text-teal-400">
            About Us
          </Link>
          <Link
            to="/start-learning"
            className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-lg w-full text-center"
          >
            Start Learning
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-1 hover:text-teal-400"
          >
            <LogIn size={23} />
            <span>Login</span>
          </Link>
        </div>
      )}
    </nav>
  );
}
