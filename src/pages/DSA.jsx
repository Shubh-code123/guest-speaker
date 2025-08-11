// src/pages/DSA.js
import React from "react";

const DSA = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
          Data Structures & Algorithms Mastery
        </h1>

        <p className="text-gray-300 mb-6 leading-relaxed">
          Our <span className="text-yellow-400 font-semibold">DSA Course</span> is designed to 
          help you crack the toughest coding interviews and competitive exams.  
          You’ll start with the **fundamentals of arrays, strings, and recursion** before diving 
          into advanced concepts like **trees, graphs, dynamic programming, and greedy algorithms**.  
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          The course follows a problem-solving-first approach, where each concept is reinforced 
          through **hands-on coding challenges** on platforms like LeetCode and Codeforces.  
          By the end, you’ll have a rock-solid understanding of DSA, along with the confidence 
          to solve even the most complex problems under time pressure.
        </p>

        <div className="bg-zinc-900 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-xl font-semibold text-yellow-300 mb-4">📅 Course Overview</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Duration:</strong> 4 Months</li>
            <li><strong>Problems:</strong> 300+ curated DSA problems</li>
            <li><strong>Platforms:</strong> LeetCode, HackerRank, Codeforces</li>
            <li><strong>Extras:</strong> Competitive Programming Basics, Mock Contests</li>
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

export default DSA;
