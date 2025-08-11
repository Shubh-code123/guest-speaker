import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Aarav Sharma",
    feedback:
      "Her session completely changed how I prepared for interviews. Super practical and inspiring!",
    rating: 5,
  },
  {
    name: "Ishita Verma",
    feedback:
      "The LinkedIn workshop was a game-changer. I optimized my profile and recruiters actually reached out!",
    rating: 4,
  },
  {
    name: "Rajat Deshmukh",
    feedback:
      "She’s not just a speaker—she’s a mentor. Every student should attend her workshops.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-black text-yellow-100 py-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-yellow-400"
        >
          💬 What Students Say About Her Sessions
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] p-6 rounded-xl shadow-md hover:shadow-yellow-400/30 transition duration-300"
            >
              <div className="flex justify-center mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-sm mb-4 text-yellow-100 italic">“{t.feedback}”</p>
              <h4 className="font-semibold text-yellow-300">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
