import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <motion.footer
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.35 }}
  >
    <motion.p
      className="footer-content"
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      Feito por{" "}
      <strong className="footer-author">
        Caique Petris!
      </strong>
      <motion.a
        href="https://www.linkedin.com/in/caiquepetris/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn de Caique Petris"
        className="footer-linkedin"
        whileHover={{ scale: 1.25, rotate: -6 }}
        whileTap={{ scale: 0.9, rotate: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <FaLinkedin size={24} />
      </motion.a>
    </motion.p>
  </motion.footer>
);

export default Footer;