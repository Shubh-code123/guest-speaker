// src/pages/PlacementPreparation.js
import React from "react";

const PlacementPreparation = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
          Placement Preparation Bootcamp
        </h1>

        <p className="text-gray-300 mb-6 leading-relaxed">
          Our <span className="text-yellow-400 font-semibold">Placement Prep Bootcamp</span> 
          equips you with everything you need to land your dream job. From **aptitude & logical 
          reasoning** to **DSA revision, resume building, and interview practice**, we’ve got 
          you covered.
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          The bootcamp features **mock HR & technical interviews**, **group discussions**, and 
          **company-specific guidance** for top recruiters like Amazon, Microsoft, TCS, and Infosys.  
          You’ll finish the program confident, job-ready, and equipped to crack any interview.
        </p>

        <div className="bg-zinc-900 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-xl font-semibold text-yellow-300 mb-4">📅 Course Overview</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Duration:</strong> 3 Months</li>
            <li><strong>Modules:</strong> Aptitude, Reasoning, DSA Revision, HR & Tech Interviews</li>
            <li><strong>Practice:</strong> 10+ Mock Interviews & GDs</li>
            <li><strong>Extras:</strong> Resume Review, LinkedIn Optimization</li>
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

export default PlacementPreparation;
