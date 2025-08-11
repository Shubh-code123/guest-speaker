import React from "react";
import { motion } from "framer-motion";
import { FaMicrophoneAlt, FaUserGraduate, FaUniversity, FaStar } from "react-icons/fa";

const stats = [
  {
    icon: <FaMicrophoneAlt size={32} />,
    label: "Talks Delivered",
    value: "50+",
  },
  {
    icon: <FaUserGraduate size={32} />,
    label: "Students Impacted",
    value: "10,000+",
  },
  {
    icon: <FaUniversity size={32} />,
    label: "Colleges Invited",
    value: "30+",
  },
  {
    icon: <FaStar size={32} />,
    label: "Avg. Feedback Rating",
    value: "4.9/5",
  },
];

const ImpactSection = () => {
  return (
    <section className="bg-[#0d0d0d] text-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-16"
        >
          🔥 The Impact So Far
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] p-6 rounded-xl shadow-md hover:shadow-yellow-500/30"
            >
              <div className="text-yellow-300 mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <p className="mt-1 text-sm text-yellow-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
