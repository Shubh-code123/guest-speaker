import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const upcomingEvents = [
  {
    date: "Aug 20, 2025",
    title: "Career Roadmap Workshop",
    location: "Delhi University",
    description: "Helping students find their ideal career path with practical guidance.",
  },
  {
    date: "Sep 2, 2025",
    title: "Resume & LinkedIn Mastery",
    location: "IIT Bombay",
    description: "Live resume reviews and LinkedIn profile building strategies.",
  },
  {
    date: "Sep 18, 2025",
    title: "Interview Confidence Boost",
    location: "BITS Pilani",
    description: "Interactive mock interview sessions and real recruiter insights.",
  },
  {
    invite: true // special card for invite button
  }
];

const UpcomingEvents = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400"
        >
          📅 Upcoming Seminars & Events
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-zinc-900 rounded-xl p-6 shadow-lg hover:shadow-yellow-400/30 transition relative"
            >
              {event.invite ? (
                <div className="flex flex-col items-center justify-center h-full">
                  <p className="text-lg text-yellow-300 mb-4">
                    Want to host a seminar?
                  </p>
                  <Link
                    to="/contact"
                    className="bg-yellow-400 text-black font-semibold px-6 py-2 rounded-lg hover:bg-yellow-500 transition"
                  >
                    Invite for Seminar →
                  </Link>
                </div>
              ) : (
                <>
                  <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
                    {event.date}
                  </span>
                  <h3 className="text-xl font-semibold text-yellow-300 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-yellow-200 italic mb-3">
                    {event.location}
                  </p>
                  <p className="text-sm text-gray-300">{event.description}</p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
