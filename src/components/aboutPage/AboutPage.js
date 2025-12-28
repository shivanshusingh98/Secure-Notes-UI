import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const AboutPage = () => {
  return (
    <div
      className="relative min-h-[calc(100vh-74px)] flex items-center justify-center
      bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]"
    >
      <div
        className="sm:w-[700px] w-[360px]
        rounded-2xl
        bg-white/20 backdrop-blur-xl
        border border-white/30
        shadow-2xl
        py-10 sm:px-12 px-6"
      >
        <h1 className="text-4xl font-bold text-white mb-4 text-center">
          About Secure Notes 🔐
        </h1>

        <p className="text-white/80 mb-6 text-center">
          SecureNote is your trusted companion for secure and private
          note-taking. We believe your thoughts deserve privacy and protection.
        </p>

        <p className="text-white/80 mb-6">
          Our mission is to provide a safe space where your notes are encrypted,
          accessible only to you, and available anytime, anywhere. With
          state-of-the-art security and a simple user experience, SecureNote
          helps you focus on what matters most.
        </p>

        <ul className="list-disc list-inside space-y-2 text-white/80 mb-8">
          <li>Two-factor authentication for extra security</li>
          <li>End-to-end encrypted notes</li>
          <li>Access notes securely from anywhere</li>
          <li>Clean, intuitive, and user-friendly design</li>
        </ul>

        <div className="flex justify-center gap-4 mt-6">
          <Link
            to="/"
            className="p-3 rounded-full bg-rose-600 hover:bg-rose-700 transition text-white"
          >
            <FaFacebookF />
          </Link>
          <Link
            to="/"
            className="p-3 rounded-full bg-rose-600 hover:bg-rose-700 transition text-white"
          >
            <FaTwitter />
          </Link>
          <Link
            to="/"
            className="p-3 rounded-full bg-rose-600 hover:bg-rose-700 transition text-white"
          >
            <FaLinkedinIn />
          </Link>
          <Link
            to="/"
            className="p-3 rounded-full bg-rose-600 hover:bg-rose-700 transition text-white"
          >
            <FaInstagram />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
