import { BookOpen, Lightbulb, Award } from "lucide-react"; // example icons
import React from "react";

export default function InstructorSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold font-['Montserrat'] text-gray-900">
          Inspire Students <span className="text-cyan-600">Worldwide</span> as
          an Online Instructor!
        </h2>
        {/* Paragraph */}
        <p className="mt-6 text-base md:text-lg text-gray-600 font-['Poppins'] leading-relaxed  mx-auto">
          Join the ranks of our highly respected instructors at Ilmi Dunya and
          play a key role in our global mission to make quality education
          accessible to all. As an online instructor, you will have the
          opportunity to teach and inspire students from across the world,
          offering a variety of courses including Arabic language, STEM
          subjects, personal development, and professional skills. As a valued
          member of our teaching community, you will be part of a movement
          working towards positive change and helping to create a brighter
          future for learners everywhere. With your expertise and dedication,
          you can make a lasting impact on the lives of students worldwide.
        </p>
        {/* Features Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {/* Feature 1 */}
          <div className="flex items-start gap-4">
            <BookOpen className="text-cyan-600 w-10 h-10 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold font-['Montserrat'] text-gray-900">
                <span className="text-cyan-600">The Knowledge</span>
              </h3>
              <p className="mt-2 text-gray-600 font-['Poppins'] text-sm leading-relaxed">
                Teach on your own schedule with flexible teaching opportunities
                at Ilmi Dunya.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-4">
            <Lightbulb className="text-cyan-600 w-10 h-10 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold font-['Montserrat'] text-gray-900">
                <span className="text-cyan-600">The Innovation</span>
              </h3>
              <p className="mt-2 text-gray-600 font-['Poppins'] text-sm leading-relaxed">
                Teach on your own schedule with flexible teaching opportunities
                at Ilmi Dunya.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-4">
            <Award className="text-cyan-600 w-10 h-10 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold font-['Montserrat'] text-gray-900">
                <span className="text-cyan-600">The Leadership</span>
              </h3>
              <p className="mt-2 text-gray-600 font-['Poppins'] text-sm leading-relaxed">
                Teach on your own schedule with flexible teaching opportunities
                at Ilmi Dunya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
