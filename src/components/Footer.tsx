import React from 'react';
import { Mail, Phone, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc text-white pt-12 pb-6 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between mb-8">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-display font-bold mb-4">Hossain<span className="text-neon-blue">.</span></h3>
            <p className="max-w-xs text-white/60 mb-6 font-light">
              Assistant Manager and Technical Specialist with extensive experience in maintenance and facility management.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="mailto:hsarkersalina@gmail.com"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-blue/20 hover:border-neon-blue/50 transition-all duration-300"
              >
                <Mail size={18} className="text-white group-hover:text-neon-blue" />
              </motion.a>
              <motion.a
                href="https://wa.me/8801685648316"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-purple/20 hover:border-neon-purple/50 transition-all duration-300"
              >
                <Phone size={18} className="text-white group-hover:text-neon-purple" />
              </motion.a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-neon-blue">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#about"
                    className="text-white/60 hover:text-neon-blue transition-colors duration-300 block"
                  >
                    About
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#skills"
                    className="text-white/60 hover:text-neon-blue transition-colors duration-300 block"
                  >
                    Skills
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#experience"
                    className="text-white/60 hover:text-neon-blue transition-colors duration-300 block"
                  >
                    Experience
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#education"
                    className="text-white/60 hover:text-neon-blue transition-colors duration-300 block"
                  >
                    Education
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#contact"
                    className="text-white/60 hover:text-neon-blue transition-colors duration-300 block"
                  >
                    Contact
                  </motion.a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-neon-purple">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="https://wa.me/8801685648316"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-neon-purple transition-colors duration-300 flex items-center"
                  >
                    WhatsApp
                    <ExternalLink size={14} className="ml-1" />
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="mailto:hsarkersalina@gmail.com"
                    className="text-white/60 hover:text-neon-purple transition-colors duration-300 flex items-center"
                  >
                    Email
                    <ExternalLink size={14} className="ml-1" />
                  </motion.a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 mt-8 text-center">
          <p className="text-white/40 text-sm">&copy; {currentYear} Hossain. All rights reserved.</p>
          <p className="text-white/20 text-xs mt-2">
            Made by{' '}
            <a
              href="https://yusuf-faisal.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neon-blue transition-colors duration-300"
            >
              Yusuf Faisal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;