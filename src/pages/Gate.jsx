// src/pages/Gate.js
import React from "react";

const Gate = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
          GATE Computer Science Preparation
        </h1>

        <p className="text-gray-300 mb-6 leading-relaxed">
          Our <span className="text-yellow-400 font-semibold">GATE CSE Course</span> is crafted 
          for aspirants aiming for top scores and prestigious PSU jobs or higher studies in IITs/NITs.  
          You’ll get **in-depth lectures** on every subject including Data Structures, Algorithms, 
          DBMS, OS, CN, TOC, Compiler Design, and Digital Logic.
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          The course includes **previous year paper discussions**, **mock tests**, and 
          personalized doubt-solving sessions. Our structured timetable ensures that you cover 
          the syllabus multiple times with effective revision strategies.
        </p>

        <div className="bg-zinc-900 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-xl font-semibold text-yellow-300 mb-4">📅 Course Overview</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Duration:</strong> 8 Months</li>
            <li><strong>Tests:</strong> 20+ Full-length mock tests</li>
            <li><strong>Material:</strong> Handwritten & Digital Notes</li>
            <li><strong>Extras:</strong> 24/7 Doubt Support, Strategy Sessions</li>
          </ul>
        </div>

        <a
          href="https://forms.gle/yourformlink"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 text-black px-6 py-3 rounded font-medium hover:bg-yellow-500 transition"
        >
          🚀 Enroll Now
        </a>
      </div>
    </section>
  );
};

export default Gate;
