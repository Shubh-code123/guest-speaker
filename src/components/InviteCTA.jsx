import React from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";
import { Link } from "react-router-dom";

const InviteCTA = () => {
  return (
    <section className="bg-black py-20 px-6 md:px-12 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-4 text-yellow-400"
        >
          🚀 Ready to Inspire Your Students?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl mb-8 text-gray-300"
        >
          SYD is available for college talks, youth events, panels, and workshops. Reach out now to lock in your date.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition duration-300"
          >
            <FaPaperPlane /> Contact to Invite
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default InviteCTA;
