
import React from "react";
import {
  FaEnvelope,
  FaInstagram,
  FaShieldAlt,
  FaFileContract,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="hidden md:block w-full bg-[#FFF5EA] pt-8 pb-6 px-4 md:px-8 lg:px-16 border-t border-[#DCC5A8] text-[#1B1B1B] text-sm relative z-10">

      <div className="max-w-7xl mx-auto">

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* COPYRIGHT */}
          <div className="font-bold tracking-tight text-[#840117]">
            <p>
              © 2027 The Red Letter Club, All Rights Reserved.
            </p>
          </div>

          {/* POLICY LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-5">

            <a
              href="https://theredletterclub.in/privacy-policy"
              className="flex items-center gap-2 text-[#1B1B1B] hover:text-[#840117] transition-colors"
            >
              <FaShieldAlt />
              Privacy Policy
            </a>

            <a
              href="https://theredletterclub.in/terms-and-conditions"
              className="flex items-center gap-2 text-[#1B1B1B] hover:text-[#840117] transition-colors"
            >
              <FaFileContract />
              Terms & Conditions
            </a>

          </div>

          {/* SOCIAL BUTTONS */}
          <div className="flex items-center gap-3">

            {/* EMAIL BUTTON */}
            <a
              href="mailto:theredlettermailclub@gmail.com"
              className="flex items-center gap-2 bg-[#840117] text-white px-5 py-2.5 rounded-full font-semibold hover:bg-[#5F0010] transition-all shadow-sm"
            >
              <FaEnvelope size={15} />
              Email Us
            </a>

            {/* INSTAGRAM BUTTON */}
            <a
              href="https://www.instagram.com/_theredletterclub_/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#840117] text-white px-5 py-2.5 rounded-full font-semibold hover:bg-[#5F0010] transition-all shadow-sm"
            >
              <FaInstagram size={16} />
              Instagram
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
