import React from "react";
import { Link } from "react-router-dom";
import Buttons from "../utils/Buttons";
import { motion } from "framer-motion";
import Brands from "./LandingPageCom/Brands/Brands";
import State from "./LandingPageCom/State";
import Testimonial from "./LandingPageCom/Testimonial/Testimonial";
import { useMyContext } from "../store/ContextApi";

const fadeInFromTop = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};
const fadeInFromBotom = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const LandingPage = () => {
  const { token } = useMyContext();

  return (
    <div className="min-h-[calc(100vh-74px)] flex justify-center items-start
                    bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]
                    text-white">
      <div className="lg:w-[80%] w-full py-16 px-5 md:px-10 space-y-8">

        {/* Hero Section */}
        <motion.h1
          className="font-montserrat uppercase xl:text-headerText md:text-4xl text-2xl mx-auto text-center font-bold sm:w-[95%] w-full"
          initial="hidden"
          animate="visible"
          variants={fadeInFromTop}
        >
          Turn your thoughts into secure, organized notes And Faster.
        </motion.h1>

        <h3 className="md:text-2xl text-xl font-semibold text-white/80 text-center">
          The #1 secure note-taking app.
        </h3>

        <p className="text-white/70 text-center sm:w-[80%] w-[90%] mx-auto">
          Manage your notes effortlessly and securely. Just type, save, and access them from anywhere
          with robust encryption and seamless synchronization.
        </p>

        {/* Action Buttons */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInFromBotom}
          className="flex items-center justify-center gap-3 py-10"
        >
          {token ? (
            <>
              <Link to="/create-note">
                <Buttons className="sm:w-52 w-44 bg-rose-600 font-semibold hover:scale-105 transition-all duration-200 cursor-pointer text-white px-10 py-3 rounded-sm">
                  Create Note
                </Buttons>
              </Link>
              <Link to="/notes">
                <Buttons className="sm:w-52 w-44 bg-blue-600 font-semibold hover:scale-105 transition-all duration-200 cursor-pointer text-white px-10 py-3 rounded-sm">
                  My Notes
                </Buttons>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login">
                <Buttons className="sm:w-52 w-44 bg-rose-600 font-semibold hover:scale-105 transition-all duration-200 cursor-pointer text-white px-10 py-3 rounded-sm">
                  SignIn
                </Buttons>
              </Link>
              <Link to="/signup">
                <Buttons className="sm:w-52 w-44 bg-blue-600 font-semibold hover:scale-105 transition-all duration-200 cursor-pointer text-white px-10 py-3 rounded-sm">
                  SignUp
                </Buttons>
              </Link>
            </>
          )}
        </motion.div>

        {/* Features Section */}
        <div className="sm:pt-14 pt-0">
          <h1 className="font-montserrat uppercase xl:text-headerText md:text-4xl text-2xl mx-auto text-center font-bold w-full mb-10">
            More Reasons Companies Around the World Use Us
          </h1>

          <Brands />
          <State />

          {/* Testimonial Section */}
          <div className="pb-10">
            <h1 className="font-montserrat uppercase pb-16 xl:text-headerText md:text-4xl text-2xl mx-auto text-center font-bold sm:w-[95%] w-full">
              Testimonials
            </h1>
            <div className="py-16 px-0">
              <Testimonial />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
