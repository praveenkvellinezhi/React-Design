import React from "react";
import { AiFillPhone,AiOutlineClockCircle } from "react-icons/ai";
import { BsChatSquareDots } from "react-icons/bs";
const TopBar=()=>{
    return (
        <div  className="flex justify-between items-center px-4 py-2">
            <div className="flex items-center">
                <BsChatSquareDots size={30} className="text-[var(--primary-dark)] mr-2"/>
                <h1 className="text-xl font-bold text-gray-700">WEEKWAY</h1>
            </div>
            <div className=" flex">
                <div className="hidden md:flex items-center px-6"> 
                    <AiOutlineClockCircle size={25} className="mr-2 text-[var(--primary-dark)]"/>
                    <p className="text-sm text-gray-700" >9AM-5PM</p>
                </div>
                 <div className="hidden md:flex items-center px-6">
                <AiFillPhone size={25} className="mr-2 text-[var(--primary-dark)]"/>
                <p className="text-sm text-gray-700">2345678</p>
            </div>
<button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300">
  Get a Free Quote
</button>

            </div>
           


          
            


        </div>
    )
}
export default TopBar