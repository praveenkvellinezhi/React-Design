import React from "react";
import Home from "../assets/Home.jpg";
const Hero = () => {
  return (
    <div className="w-full h-[90vh]">
      <img src={Home} alt="" className="w-full h-full object-cover" />
      <div className="max-w-[1140px] m-auto">
        <div className="absolute top-[40%] w-full md:-[50%] max-w-[600px] h-full flex flex-col text-white p-4">
          <h1 className="font-bold text-4xl">Find Your Special Trip</h1>
          <h2 className="text-4xl py-4 italic">With WeekWay</h2>
          <p className="text-xl ">
            Weekway is your ultimate trip planning companion, helping you design
            personalized travel experiences with ease. 🌍 From weekend getaways
            to dream vacations,
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
