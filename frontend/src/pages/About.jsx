import React from "react";
import { assets } from "../assets/assets";

function About() {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          ABOUT<span className="text-gray-700 font-medium">US</span>
        </p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.about_image}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>
            The Arrupe Jesuit University Center for Ethics in Society is founded on the African notion 
            that “to be human is to be ethical.” Human beings are endowed by numerous intelligences, capabilities, abnormalities and abilities. 
            However, one underlying and essential characteristic of being human is to be ethical, despite the magnitude or the apparent  outweighing of this notion by other evils, instrumental and techno-science capabilities.
          </p>
          <p>
            At Med Connect, we're dedicated to making healthcare more accessible
            and convenient. Our platform connects patients with top medical
            professionals, streamlining the appointment booking process
          </p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold">CHOOSE US</span>
        </p>
      </div>
      <div className="flex flex-col md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>OUR MISSION</b>
          <p>
            To be an African Jesuit Centre of academic excellence, making a quality contribution to integral human formation through the development of women and men of intellectual competence, compassion, conscience and commitment in the service of justice and love based on research and innovation.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>OUR VISION</b>
          <p>
            To be a world class African Jesuit University offering integral human development.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>OUR CORE VALUES</b>
          <ul>
            <li>Excellence.</li>
            <li>Accountability.</li>
            <li>Service.</li>
            <li>Innovation.</li>
            
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
