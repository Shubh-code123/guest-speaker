// src/components/ServicesSection.jsx
import React from "react";
import { FaChalkboardTeacher, FaLaptopCode, FaGraduationCap } from "react-icons/fa";

const ServicesSection = () => {
  const services = [
    {
      icon: <FaChalkboardTeacher size={30} />,
      title: "Live Seminars",
      desc: "Inspiring school & college students with powerful sessions on growth & learning.",
    },
    {
      icon: <FaLaptopCode size={30} />,
      title: "Practical Courses",
      desc: "Skill-based online courses offered after the sessions with hands-on content.",
    },
    {
      icon: <FaGraduationCap size={30} />,
      title: "Career Guidance",
      desc: "Helping students pick the right path in tech, design, management, and more.",
    },
  ];

  return (
    <div className="bg-black py-16 px-6 md:px-20 text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 text-center mb-12">
        What She Offers
      </h2>
      <div className="grid md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-zinc-900 hover:shadow-yellow-400/30 p-6 rounded-xl shadow-lg transform transition-transform hover:-translate-y-2 duration-300"
          >
            <div className="text-yellow-400 flex gap-10 mb-4">{service.icon}
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">
              {service.title}
            </h3></div>
            <p className="text-gray-300">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
