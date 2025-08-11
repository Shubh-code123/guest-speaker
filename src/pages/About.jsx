import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-black text-white px-4  sm:px-10 py-26">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold mb-4"
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg sm:text-xl max-w-3xl mx-auto text-gray-300"
        >
          We're on a mission to bridge the gap between learners and industry experts through immersive events, mini courses, and valuable networking.
        </motion.p>
      </section>

      {/* Our Mission */}
      <section className="max-w-5xl mx-auto mb-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=350&q=80"
            alt="mission"
            className="rounded-xl w-full object-cover shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-400 mb-4">
              At Invite, we strive to make learning engaging, accessible, and practical. Whether you're a student, professional, or a curious learner — we have something for everyone.
            </p>
            <p className="text-gray-400">
              From bootcamps and workshops to events and internships — we’re creating a new ecosystem of collaborative growth and opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-6xl mx-auto mb-20 text-center">
        <h2 className="text-3xl font-semibold mb-10">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: "Innovation",
              desc: "We constantly explore creative ways to teach, grow, and connect communities.",
            },
            {
              title: "Inclusivity",
              desc: "We welcome learners from every background and discipline.",
            },
            {
              title: "Real Impact",
              desc: "Every course, event, and partnership is designed to deliver tangible outcomes.",
            },
          ].map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-[#111] p-6 rounded-lg shadow hover:shadow-lg hover:bg-[#1a1a1a] duration-300"
            >
              <h3 className="text-xl text-yellow-500 font-bold mb-2">{val.title}</h3>
              <p className="text-gray-400">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-6xl mx-auto mb-20 text-center">
        <h2 className="text-3xl font-semibold mb-10">What We've Achieved</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            ["50+", "Events Hosted"],
            ["10k+", "Learners Enrolled"],
            ["100+", "Industry Experts"],
            ["4.9★", "Average Rating"],
          ].map(([count, label], idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-[#111] rounded-lg p-6 shadow"
            >
              <h3 className="text-3xl font-bold text-yellow-400 mb-2">
                {count}
              </h3>
              <p className="text-gray-300">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center mt-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-4"
        >
          Ready to Start Your Journey?
        </motion.h2>
        <p className="text-gray-400 mb-6">
          Join our community and gain access to expert sessions, career advice, and more.
        </p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          href="/contact"
          className="inline-flex items-center gap-2 bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
        >
          Contact Us <FaArrowRight />
        </motion.a>
      </section>
    </div>
  );
};

export default About;
