import React from "react";
import { useNavigate } from "react-router-dom";
import UpcomingEvents from "../components/UpcomingEvents";

const seminars = [
  {
    title: "Career Launchpad",
    date: "June 15, 2025",
    location: "Delhi University",
    description: "Helping students explore career options after 12th grade.",
  },
  {
    title: "Goal Setting Masterclass",
    date: "July 2, 2025",
    location: "IIT Indore",
    description: "Workshop on how to set achievable academic and life goals.",
  },
  {
    title: "Motivation Drive",
    date: "July 10, 2025",
    location: "BITS Pilani",
    description: "Boosting confidence and motivation in college students.",
  },
  {
    title: "Resume & Interview Skills",
    date: "July 20, 2025",
    location: "MIT Pune",
    description: "Interactive session on building strong resumes and interviews.",
  },
  {
    title: "Career Counselling Workshop",
    date: "August 5, 2025",
    location: "PIEMR Indore",
    description: "Detailed seminar on career guidance for engineering students.",
  },
  {
    title: "Women in Tech",
    date: "August 15, 2025",
    location: "JNU Delhi",
    description: "Empowering young women to choose careers in STEM fields.",
  },
  {
    title: "Confidence Building",
    date: "August 22, 2025",
    location: "NIT Bhopal",
    description: "Helping students conquer stage fear and public speaking.",
  },
  {
    title: "Parent-Student Counselling",
    date: "September 2, 2025",
    location: "DAV School, Jaipur",
    description: "Aligning parental expectations with student career goals.",
  },
  {
    title: "Career Beyond India",
    date: "September 10, 2025",
    location: "Shiv Nadar University",
    description: "Exploring career and education opportunities abroad.",
  },
  {
    title: "Entrepreneurship Talk",
    date: "September 20, 2025",
    location: "Amity University",
    description: "How to start early and think like a young entrepreneur.",
  },
];

const Events = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white py-26 px-6 md:px-16">
      <UpcomingEvents/>
      <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10 text-center">
        Seminars & Events
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {seminars.map((seminar, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] border border-yellow-500 p-6 rounded-lg shadow-md hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl text-yellow-300 font-semibold mb-2">{seminar.title}</h3>
            <p className="text-sm text-gray-300 mb-1">
              <strong>Date:</strong> {seminar.date}
            </p>
            <p className="text-sm text-gray-300 mb-1">
              <strong>Location:</strong> {seminar.location}
            </p>
            <p className="text-sm text-gray-400 mt-2">{seminar.description}</p>
          </div>
        ))}
      </div>

      {/* Invite Button */}
      <div className="mt-14 text-center">
        <button
          onClick={() => navigate("/contact")}
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition duration-300"
        >
          Invite for Seminar
        </button>
      </div>
    </div>
  );
};

export default Events;
