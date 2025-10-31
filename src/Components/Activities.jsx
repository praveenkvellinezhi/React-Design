 import React from "react";
 import Resort from "../assets/Resort.jpg"
 import Resort2 from "../assets/Resort2.jpg"
 import Resort3 from "../assets/Resort3.jpg"
 import Resort4 from "../assets/Resort4.jpg"

 const Activities = () =>{





    return (<div className="max-width-[1140px] m-auto  w-full md:flex mt-[-75px] sm:flex  justify-center items-center ">
<div className="relative p-2 sm:p-4">
  <h3 className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg sm:text-xl md:text-2xl text-white font-bold text-center">
    Resorts
  </h3>

  <img
    className="w-full full sm:h-64 md:h-80 lg:h-96 object-cover border-4 border-white shadow-lg rounded-lg"
    src={Resort4}
    alt="Resort"
  />
</div>

       <div className="relative p-2 sm:p-4">
  <h3 className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg sm:text-xl md:text-2xl text-white font-bold text-center">
    Resorts
  </h3>

  <img
    className="w-full h-full sm:h-64 md:h-80 lg:h-96 object-cover border-4 border-white shadow-lg rounded-lg"
    src={Resort4}
    alt="Resort"
  />
</div>

       <div className="relative p-2 sm:p-4">
  <h3 className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg sm:text-xl md:text-2xl text-white font-bold text-center">
    Resorts
  </h3>

  <img
    className="w-full h-full sm:h-64 md:h-80 lg:h-96 object-cover border-4 border-white shadow-lg rounded-lg"
    src={Resort4}
    alt="Resort"
  />
</div>

       
    </div>

    )
 }

 export default Activities