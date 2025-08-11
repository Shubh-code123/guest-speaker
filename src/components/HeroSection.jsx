import React from 'react';
import { motion } from 'framer-motion';

function HeroSection() {
  return (
    <section className="bg-black text-white min-h-screen flex items-center justify-center px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm <span className="text-[#FACC15]">Priya Sharma</span>
          </h1>
          <p className="text-lg text-gray-300">
            Career Mentor & Public Speaker for Schools & Colleges
          </p>
          <p className="text-gray-400">
            I help students discover their potential and guide them towards the right career path through live seminars and workshops across India.
          </p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#FACC15] text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition">
              Invite for Seminar
            </button>
            <button className="border border-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition">
              View Courses
            </button>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=350&q=80"
            alt="Speaker"
            className="rounded-xl w-72 md:w-96 shadow-xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
