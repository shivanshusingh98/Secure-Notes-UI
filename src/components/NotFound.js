import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="text-center max-w-xl">
        <h1 className="mb-4 text-7xl md:text-9xl font-extrabold text-white">
          404
        </h1>

        <p className="mb-4 text-2xl md:text-4xl font-bold text-white">
          Something’s missing
        </p>

        <p className="mb-8 text-base md:text-lg text-white/70">
          Sorry, we can’t find that page. But don’t worry — your secure notes are
          just one click away.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white rounded-lg bg-btnColor hover:opacity-90 transition-all duration-300 shadow-lg"
        >
          Back to Homepage
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
