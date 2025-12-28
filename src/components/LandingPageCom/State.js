import React from "react";
import CardSlider from "./CardSlider";

const State = () => {
  return (
<div className="py-28 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] rounded-lg mt-20 mb-20">

      <div className="flex justify-between items-center md:px-0 px-4">
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <span className="sm:text-4xl text-white font-bold">7x</span>
          <span className="text-white/70 text-center sm:text-sm text-xs">
            High Conversion Rate
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <span className="sm:text-4xl text-white font-bold">42x</span>
          <span className="text-white/70 text-center sm:text-sm text-xs">
            Faster Impression
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <span className="sm:text-4xl text-white font-bold">300%</span>
          <span className="text-white/70 text-center sm:text-sm text-xs">
            Higher Lead Quality
          </span>
        </div>
      </div>

      <div className="mt-10 md:px-0 px-4">
        <h3 className="text-white text-2xl font-semibold pb-5 pt-6 pl-5">
          Metrics For Secure Notes
        </h3>

        <div className="flex md:flex-row flex-col md:gap-0 gap-16 justify-between pl-5" >
          <ul className="list-disc sm:px-5 ps-10 text-white/80 flex flex-col gap-5 flex-1 overflow-hidden">
            <li>Trusted by thousands of users worldwide.</li>
            <li>Experience reliable access to your notes anytime, anywhere.</li>
            <li>Quickly access your notes with our optimized search feature.</li>
            <li>Seamless note synchronization across devices.</li>
            <li>10,000+ trusted users</li>
            <li>99.9% uptime</li>
            <li>2x faster note retrieval</li>
          </ul>
          <div className="flex-1 overflow-hidden">
            <CardSlider />
          </div>
        </div>
      </div>
    </div>
  );
};

export default State;
