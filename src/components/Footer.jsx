import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Music2, Instagram, Tv } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center space-x-3">
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/f85c14c7434486752c7b6e3fc2f04a5d.png" alt="Logo MEC" className="h-12 w-auto" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row items-center gap-6 text-gray-300"
          >
            <div className="flex items-center space-x-2">
              <Phone size={16} className="text-orange-500" />
              <span>+225 05 64 36 55 53</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16} className="text-orange-500" />
              <span>contact@mec-ci.org</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/1FaMnxJRzN/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@meccotedivoire?_r=1&_t=ZM-925dLIo7t7M"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
              >
                <Music2 size={20} />
              </a>
              <a
                href="https://www.instagram.com/mouvement_education_citoyenne?igsh=MXJhdGo3OHY2OGwxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://whatsapp.com/channel/0029VbBIgx7HwXbCE1s5js3ye"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
              >
                <Tv size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-gray-800 mt-6 pt-6 text-center"
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} Mouvement pour l’Education à la Citoyenneté (MEC). Tous droits réservés.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;