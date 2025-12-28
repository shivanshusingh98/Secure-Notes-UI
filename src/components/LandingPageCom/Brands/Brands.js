import React from "react";
import { IoIosPartlySunny } from "react-icons/io";
import { AiOutlineGlobal } from "react-icons/ai";
import { MdOutlineSecurity } from "react-icons/md";
import { SiPythonanywhere } from "react-icons/si";
import { TbPackageExport } from "react-icons/tb";
import { FcAssistant } from "react-icons/fc";
import BrandItem from "./BrandItem";

const Brands = () => {
  return (
    <div className="bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] py-16 rounded-lg">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Our Partners & Features
        </h2>
        <p className="text-white md:w-2/3 w-11/12 mx-auto">
          We connect with top platforms and provide global support, secure operations, and seamless onboarding to enhance your workflow.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-6 gap-y-10 md:px-10 px-5">
        <BrandItem
          title="World Class Partners"
          text="Connect with LinkedIn, Google, and 70+ other apps and tools to get more done. Make your work easier by linking your favorite platforms."
          icon={IoIosPartlySunny}
        />
        <BrandItem
          title="Fast Global Supports"
          text="Stay on top of tasks, calendars, and messages in one spot. Save time and focus better with our easy connections."
          icon={AiOutlineGlobal}
        />
        <BrandItem
          title="Trusting Security"
          text="Secure your data with trusted platforms and advanced protection for your work environment."
          icon={MdOutlineSecurity}
        />
        <BrandItem
          title="Anywhere Recruiting"
          text="Manage hiring and onboarding remotely with our seamless global tools."
          icon={SiPythonanywhere}
        />
        <BrandItem
          title="Export Advice"
          text="Export your data and reports efficiently with simple integrations."
          icon={TbPackageExport}
        />
        <BrandItem
          title="Assisted Onboarding"
          text="Get guided onboarding assistance for you and your team to accelerate setup."
          icon={FcAssistant}
        />
      </div>
    </div>
  );
};

export default Brands;
