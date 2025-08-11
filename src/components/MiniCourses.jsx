import React from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaChalkboardTeacher, FaUserTie } from "react-icons/fa";

const courses = [
  {
    title: "Resume Mastery",
    description: "Learn to craft a job-winning resume tailored for top companies.",
    icon: <FaLaptopCode className="text-yellow-400 text-3xl" />,
  },
  {
    title: "Ace Your Interviews",
    description: "Master real-world interview strategies and confidence building.",
    icon: <FaUserTie className="text-yellow-400 text-3xl" />,
  },
  {
    title: "LinkedIn Branding",
    description: "Build a magnetic LinkedIn profile to attract recruiters.",
    icon: <FaChalkboardTeacher className="text-yellow-400 text-3xl" />,
  },
];

const MiniCourses = () => {
  return (
    <section className="relative bg-black text-yellow-100 py-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-yellow-400"
        >
          🎓 Explore Her Signature Mini Courses
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-zinc-900 shadow-lg p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-yellow-400/30 transition duration-300"
            >
              <div className="mb-4">{course.icon}</div>
              <h3 className="text-xl font-semibold text-yellow-300 mb-2">{course.title}</h3>
              <p className="text-gray-300 text-sm">{course.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Go to course link - positioned in bottom-right on large screens, below content on mobile */}
      <a
        href="/courses"
        className="text-yellow-400 text-xl font-medium flex items-center gap-1 transition-opacity duration-300 mt-8 sm:mt-4
                   sm:absolute sm:right-25 sm:bottom-6"
      >
        Go To Course →
      </a>
    </section>
  );
};

export default MiniCourses;
