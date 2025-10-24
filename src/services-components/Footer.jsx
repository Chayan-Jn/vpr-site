import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      className="footer-advanced"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h3>Let’s Talk</h3>
      <p>
        Whether you’re launching something new or refreshing what you already
        have, we’d love to help you tell your story.
      </p>

      <div className="footer-links">
        <p>🌐 www.vaidpr.com</p>
        <p>📧 info@vaidpr.com</p>
        <p>📞 +91 8130573690</p>
      </div>
    </motion.footer>
  );
};

export default Footer;
