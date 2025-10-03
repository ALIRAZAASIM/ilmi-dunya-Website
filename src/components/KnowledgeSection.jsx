import React from "react";
import { BookOpen, Rocket, Users, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    id: "01",
    title: "The Knowledge",
    icon: <BookOpen size={36} className="text-cyan-600" />,
  },
  {
    id: "02",
    title: "The Innovation",
    icon: <Rocket size={36} className="text-cyan-600" />,
  },
  {
    id: "03",
    title: "The Leadership",
    icon: <Users size={36} className="text-cyan-600" />,
  },
];

const KnowledgeSection = () => {
  return (
    <section className="px-6 py-16 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Left-aligned Heading */}
        <h1 className="text-4xl font-bold text-gray-900 text-left">
          Shaping The <span className="text-cyan-600">Future</span> of Knowledge
        </h1>

        {/* Left-aligned Paragraphs */}
        <p className="mt-4 text-lg text-gray-700 text-left">
          At Ilmi Dunya, we believe that nurturing the right skills today is the
          foundation for building a brighter tomorrow.
        </p>

        <p className="mt-4 text-lg text-gray-700 text-left font-normal">
          To achieve lasting excellence over the next hundred years, it is vital
          to empower learners of all ages with the tools they need to thrive. We
          have divided this vision into three core pillars:
        </p>
      </div>

      {/* Pillars Section */}
      <div className="mt-12 flex flex-col md:flex-row gap-8 items-start justify-center">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-gray-50 w-full max-w-[260px] p-6 shadow-md hover:shadow-lg transition"
          >
            {/* Top row: Number + Icon */}
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold text-cyan-600">
                {pillar.id}
              </div>
              <div>{pillar.icon}</div>
            </div>

            {/* Title + Link */}
            <h3 className="mt-6 text-xl font-semibold text-cyan-600">
              {pillar.title}
            </h3>
            <a
              href="#"
              className="mt-2 inline-flex items-center gap-1 text-sm text-cyan-600 font-semibold hover:underline"
            >
              View Details
              <ArrowUpRight size={16} className="inline" />
            </a>
          </div>
        ))}
      </div>

      {/* Footer Paragraph */}
      <div className="mt-12 max-w-5xl mx-auto">
        <p className="text-lg text-gray-700 text-left">
          Some transformations take generations to achieve, which is why{" "}
          <strong>Ilmi Dunya</strong> is committed to acting now. By investing
          in skills, innovation, and leadership today, we lay the foundation for
          an enduring legacy of empowered learners across the world.
        </p>
      </div>
    </section>
  );
};

export default KnowledgeSection;
