import React from "react";
import aboutImg from "../assets/Home.jpg";

const About = () => {
  return (
      <div className="max-w-[1140px] mx-auto px-6 grid md:grid-cols-2 items-center gap-10">

    
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={aboutImg}
            alt="About WeekWay"
            className="w-full h-[350px] object-cover hover:scale-105 transition duration-300"
          />
        </div>

    
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About <span className="text-gray-600">WeekWay</span>
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            At WeekWay, we believe every journey should be effortless and memorable.
            Whether it’s a weekend escape or a grand adventure, our expert planners
            help you craft the perfect itinerary — tailored to your preferences,
            budget, and dreams.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            From hidden gems to luxury resorts, we take care of every detail —
            destinations, stays, routes, and experiences — so you can travel
            stress-free and enjoy every moment.
          </p>
         <button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300">

            Learn More
          </button>
        </div>
      </div>
 
  );
};

export default About;

