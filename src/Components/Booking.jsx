import React from "react";

const Booking = () => {
  return (
    <div id="deals" className="max-w-[1140px] m-auto w-full p-4">
      <form action="" className="lg:flex lg:justify-between w-full items-center ">
        <div className="flex flex-col my-2 py-2">
          <label>Destination</label>
          <select className="lg:w-[300px] md:w-full border rounded-md p-2">
            <option value="">Grand Antique</option>
            <option value="">London</option>
            <option value="">Auckland</option>
            <option value="">Maldives</option>
            <option value="">Cozumel</option>
          </select>
        </div>
        <div className="flex w-full">
          <div className="flex flex-col w-full lg:max-w-[250px] my-2 p-2">
            <label htmlFor="">Check In</label>
            <input type="date" className="border rounded-md  p-2 " />

          </div>
          <div className="flex flex-col w-full lg:max-w-[250px]  my-2 p-2">
            <label htmlFor="">Check Out</label>
            <input type="date" className="border rounded-md  p-2 " />

          </div>
        </div>
        <div className="flex flex-col my-2 p-2 w-full">
             <label htmlFor="">Search</label>
        <button className=" w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300"> Rates & Availabilities</button>
      
        </div>

       </form>
    </div>
  );
};

export default Booking;
