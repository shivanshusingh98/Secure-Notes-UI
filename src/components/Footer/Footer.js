import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
  <footer className="py-6 lg:py-2 relative bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
      <div className="xl:px-10 sm:px-6 px-4 flex lg:flex-row flex-col lg:gap-0 gap-5 justify-between items-center">
        {/* Links */}
        <ul className="flex flex-1 md:gap-6 gap-4 text-white flex-row items-center">
          <li>
            <Link to="/about">
              <span className="hover:underline">About Us</span>
            </Link>
          </li>
          <li>
            <Link to="/">
              <span className="hover:underline">Services</span>
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <span className="hover:underline">Contact</span>
            </Link>
          </li>
          <li>
            <Link to="/">
              <span className="hover:underline">Privacy Policy</span>
            </Link>
          </li>
        </ul>

        {/* Copyright */}
        <p className="w-fit flex items-center text-white text-sm">
          <span>&copy;{currentYear} SecureNote | All rights reserved.</span>
        </p>

        {/* Social icons */}
        <div className="flex-1 flex flex-row gap-6 lg:justify-end justify-start items-center">
          <Link
            className="text-white border h-10 w-10 flex justify-center items-center border-white rounded-full p-2 hover:bg-blue-600 transition-colors duration-300"
            to="https://facebook.com"
          >
            <FaFacebookF width={20} height={20} />
          </Link>
          <Link
            className="text-white border h-10 w-10 flex justify-center items-center border-white rounded-full p-2 hover:bg-blue-600 transition-colors duration-300"
            to="https://linkedin.com"
          >
            <FaLinkedinIn width={20} height={20} />
          </Link>
          <Link
            className="text-white border h-10 w-10 flex justify-center items-center border-white rounded-full p-2 hover:bg-blue-600 transition-colors duration-300"
            to="https://twitter.com"
          >
            <FaTwitter width={20} height={20} />
          </Link>
          <Link
            className="text-white border h-10 w-10 flex justify-center items-center border-white rounded-full p-2 hover:bg-blue-600 transition-colors duration-300"
            to="https://instagram.com"
          >
            <FaInstagram width={20} height={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
