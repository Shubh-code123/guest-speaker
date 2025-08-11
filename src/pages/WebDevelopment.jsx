// src/pages/WebDevelopment.js
import React from "react";

const WebDevelopment = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
          Web Development Mastery Program
        </h1>

        <p className="text-gray-300 mb-6 leading-relaxed">
          Our <span className="text-yellow-400 font-semibold">Web Development Course</span> is 
          designed to take you from absolute beginner to confident full-stack developer.  
          You will start with the **foundations of HTML, CSS, and JavaScript**, mastering the 
          art of creating responsive, visually appealing websites. As you progress, you’ll 
          dive deep into **React.js** for dynamic front-end applications and explore **Node.js** 
          & **Express** for building powerful back-end systems.  
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          Beyond coding, we focus on **real-world projects**, **version control (Git/GitHub)**, 
          and **deployment strategies** to help you confidently launch applications online.  
          Whether your goal is to work at a top tech company, become a freelancer, or build 
          your own startup, this course will provide the skills, mindset, and industry insights 
          you need to succeed.
        </p>

        <div className="bg-zinc-900 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-xl font-semibold text-yellow-300 mb-4">📅 Course Overview</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Duration:</strong> 6 Months</li>
            <li><strong>Projects:</strong> 5+ Real-world portfolio projects</li>
            <li><strong>Technologies:</strong> HTML, CSS, JavaScript, React.js, Node.js, Express, MongoDB</li>
            <li><strong>Extras:</strong> Resume Building, GitHub Optimization & Interview Prep</li>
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

export default WebDevelopment;
