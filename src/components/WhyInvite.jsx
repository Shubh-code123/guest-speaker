// src/components/WhyInvite.jsx
import React from "react";
import { motion } from "framer-motion";

const points = [
  "Delivered 100+ impactful sessions across India",
  "Connects deeply with students and solves real-life problems",
  "Simplifies complex concepts in fun & interactive ways",
  "Proven track record of boosting student enrollments",
  "Tailors content for school and college audiences",
];

const WhyInvite = () => {
  return (
    <section className="bg-[#0d0d0d] text-yellow-400 py-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          Why Invite Her as a Guest Speaker?
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2 text-left">
          {points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-zinc-900 hover:shadow-yellow-400/30 p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-transform duration-300"
            >
              <p className="text-gray-300 text-lg">• {point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyInvite;
