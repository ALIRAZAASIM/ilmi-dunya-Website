import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
export default function Footer() {
  return (
    <footer className="bg-black text-white px-10 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <div className="bg-cyan-600 text-white font-bold w-14 h-14 flex items-center justify-center gap-0.5 text-3xl">
              I <span className="text-black">D</span>
            </div>
            <h2 className="font-['Montserrat'] font-extrabold text-3xl">
              I<span className="text-cyan-600">L</span>M
              <span className="text-cyan-600">I</span> DUNYA
              <div className="text-cyan-500 tracking-widest font-light pt-1 text-2xl">
                A C A D E M I A
              </div>
            </h2>
          </div>

          {/* Contact */}
          <div className="space-y-2 font-light">
            <p className="flex items-center space-x-2">
              <Mail className=" text-cyan-400" />
              <span>youremail@gmail.com</span>
            </p>
            <p className="flex items-center space-x-2">
              <Phone className=" text-cyan-400 pt-1" />
              <span>+012-3456-789</span>
            </p>
          </div>

          {/* Social Links */}
          <div className="mt-5">
            <p className="font-medium mb-2 py-1 text-2xl">Follow Us</p>
            <div className="flex space-x-3">
              <Instagram className="w-7 h-6 px-1  text-black bg-cyan-600 hover:text-cyan-400 cursor-pointer" />
              <Linkedin className="w-7 h-6 px-1 text-black bg-cyan-600 hover:text-cyan-400 cursor-pointer" />
              <Youtube className="w-7 h-6 px-1 text-black bg-cyan-600 hover:text-cyan-400 cursor-pointer" />
              <Twitter className="w-7 h-6 px-1 text-black bg-cyan-600 hover:text-cyan-400 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-3">Categories</h3>
          <ul className="space-y-4 text-sm font-light cursor-pointer">
            <li>
              <Link to="/KnowledgeSection" className="hover:text-cyan-600">
                The Knowledge
              </Link>
            </li>
            <li>
              <Link to="/KnowledgeSection" className="hover:text-cyan-600">
                The Innovation
              </Link>
            </li>
            <li>
              <Link to="/KnowledgeSection" className="hover:text-cyan-600">
                The Leadership
              </Link>
            </li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold mb-3">About</h3>
          <ul className="space-y-4 text-sm font-light cursor-pointer">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3 ">Learn More</h3>
          <ul className="space-y-4 text-sm font-light cursor-pointer">
            <li>FAQs</li>
            <li>Blogs</li>
            <li>Learning Resources</li>
            <li>Jobs</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-8 pt-4 text-center text-sm text-gray-400">
        {/* © {new Date().getFullYear()} ILMI DUNYA Academia. All rights reserved. */}
      </div>
    </footer>
  );
}
