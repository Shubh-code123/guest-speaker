// src/pages/Courses.js
import React from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    title: "Web Development",
    path: "/web-development",
    description: "Learn HTML, CSS, JavaScript, React, and backend basics to become a full-stack web developer.",
  },
  {
    title: "Data Structures & Algorithms (DSA)",
    path: "/dsa",
    description: "Master problem-solving with in-depth DSA concepts and competitive programming practice.",
  },
  {
    title: "GATE Preparation",
    path: "/gate",
    description: "Comprehensive study plan and resources for cracking the GATE exam with top rank.",
  },
  {
    title: "Placement Preparation",
    path: "/placement-prep",
    description: "A step-by-step roadmap to ace aptitude, technical interviews, and HR rounds.",
  },
];

const Courses = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 text-center mb-12">
          📚 Our Courses
        </h1>
        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 rounded-xl shadow-lg hover:shadow-yellow-400/30 hover:-translate-y-2 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-yellow-300 mb-2">{course.title}</h2>
                <p className="text-gray-300 text-sm mb-4">{course.description}</p>
              </div>
              <Link
                to={course.path}
                className="self-end mt-4 inline-block bg-yellow-400 text-black px-4 py-2 rounded font-medium hover:bg-yellow-500 transition"
                onClick={() => window.scrollTo(0, 0)}
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
