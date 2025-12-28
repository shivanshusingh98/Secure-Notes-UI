import React from "react";

const TestimonialItem = ({ title, text, name, status }) => {
  return (
    <div
      className="bg-white/10 backdrop-blur-md border border-white/30
                 p-6 rounded-lg shadow-2xl hover:shadow-xl hover:scale-105
                 transform transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-3 border-b border-white/30 pb-2 text-white">
        {title}
      </h3>
      <p className="text-white/80 mb-5">{text}</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex flex-col">
          <span className="font-semibold text-white">{name}</span>
          <span className="text-white/50 text-sm">{status}</span>
        </div>
      </div>
    </div>
  );
};

const Testimonial = () => {
  return (
    <div className="bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] py-16 rounded-lg" >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          What Our Users Say
        </h2>
        <p className="text-white/70 md:w-2/3 w-11/12 mx-auto">
          Our secure note-taking app is loved by users worldwide. Here’s what they have to say.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 md:px-10 px-5">
        <TestimonialItem
          title="Natives Api"
          text="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
          name="Easin"
          status="Creator"
        />
        <TestimonialItem
          title="Natives Api"
          text="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
          name="Easin"
          status="Creator"
        />
        <TestimonialItem
          title="Natives Api"
          text="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
          name="Easin"
          status="Creator"
        />
      </div>
    </div>
  );
};

export default Testimonial;
