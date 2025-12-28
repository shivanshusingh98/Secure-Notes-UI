import React from "react";

const ContactPage = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <div className="min-h-[calc(100vh-74px)] flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-white text-center mb-3">
          Contact Us
        </h1>

        <p className="text-white/70 text-center mb-6 text-sm">
          We'd love to hear from you. Please fill out the form below and we’ll
          get back to you soon.
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-white/80 mb-1 text-sm">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-btnColor"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white/80 mb-1 text-sm">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-btnColor"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-white/80 mb-1 text-sm">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-btnColor resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-btnColor text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
