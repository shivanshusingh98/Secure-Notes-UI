import React from "react";
import { motion } from "framer-motion";

const BrandItem = ({ text, icon: Icon, title }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white/10 backdrop-blur-md border border-white/20
                 rounded-3xl shadow-2xl flex flex-col pt-7 pb-10 px-6
                 items-center gap-4 justify-center hover:shadow-xl hover:scale-105
                 transform transition-all duration-300 text-white"
    >
      <Icon className="text-5xl mb-3" />
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-white/80 text-center">{text}</p>
    </motion.div>
  );
};

export default BrandItem;
