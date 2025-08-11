import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const events = [
  {
    title: "VIT Vellore – How to Ace LinkedIn",
    img: "https://vit.ac.in/wp-content/uploads/2025/03/1-1.webp",
    description: "Engaged 200+ students in a hands-on profile optimization workshop.",
  },
  {
    title: "PIEMR Indore – Resume Building",
    img: "https://images.shiksha.com/mediadata/images/1736941893phpqK1epl.jpeg",
    description: "Live resume reviews and recruiter mindset tips for final-year students.",
  },
  {
    title: "NMIMS Mumbai – Career Clarity Talk",
    img: "https://ruchee.business.blog/wp-content/uploads/2020/06/nmims3-1.jpg",
    description: "Interactive session on choosing the right path after graduation.",
  },
];

const MiniEvents = () => {
  return (
    <section className="bg-[#0d0d0d] text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400"
        >
          🎤 SYD Mini Events Across Campuses
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:shadow-yellow-400/30 transition flex flex-col justify-between group"
            >
              <img
                src={event.img}
                alt={event.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-yellow-300 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-yellow-100">{event.description}</p>
                </div>

                {/* Responsive: show on mobile always, show on desktop only on hover */}
                <div className="flex justify-end mt-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    to="/events"
                    className="text-yellow-300 hover:text-yellow-400 text-sm font-semibold flex items-center gap-1"
                  >
                    Know More <span className="text-lg">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MiniEvents;
