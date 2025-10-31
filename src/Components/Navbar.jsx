import React from "react";
import { FaBars } from "react-icons/fa";
import { BsChatSquareDots } from "react-icons/bs";
import { FaFacebook,FaTwitter,FaGooglePlusG,FaInstagram } from "react-icons/fa";
import { useEffect, useState } from "react";


const Navbar = ( )=>{
    const [nav,setNav]=useState(false);

    const handleNav=()=>{
        setNav(!nav)



    }
    return(
        <div className="w-full min-h-[150px] flex justify-between items-center absolute z-10 text-white bg-gray-700/80">
    <ul className="hidden sm:flex space-x-8 px-6 font-medium text-white">
  <li>
    <a
      href="/"
      className="hover:text-blue-300 transition-colors duration-300 relative group"
    >
      HOME
      <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
    </a>
  </li>
  <li>
    <a
      href="#gallery"
      className="hover:text-blue-300 transition-colors duration-300 relative group"
    >
      Gallery
      <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
    </a>
  </li>
  <li>
    <a
      href="#deals"
      className="hover:text-blue-300 transition-colors duration-300 relative group"
    >
      Deals
      <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
    </a>
  </li>
  <li>
    <a
      href="#contact"
      className="hover:text-blue-300 transition-colors duration-300 relative group"
    >
      Contact
      <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
    </a>
  </li>
</ul>


            <div className="flex justify-between">
                <FaFacebook size={25} className=" mx-4" />
                <FaTwitter size={25} className="  mx-4 " />
                <FaGooglePlusG size={25} className="  mx-4" />
                <FaInstagram size={25} className=" mx-4" />


            </div>
            {/* hamburger menu */}

            <div onClick={handleNav} className="sm:hiddden z-10">
                <FaBars size={20} className="mr-4 cursor-pointer"/>
            </div>
            {/* mobile menu */}
            <div onClick={handleNav} className={ nav ?"overflow-y-hidden md:hidden  ease-in duration-300 absolute text-gray-300 left-0 top-0 w-full h-screen bg-black/90 px-4 py-7 ":"absolute top-0 h-screen left-[-100%] ease-in duration-500"}>
  <ul className="flex flex-col space-y-6 text-lg font-medium">
                           <li className="text-2xl py-8">
                    <a href="/">HOME</a>
                </li >
                  <li className="text-2xl py-8">
                    <a href="#gallery">Gallery</a>
                </li>
                  <li className="text-2xl py-8">
                    <a href="#deals">Deals</a>
                </li>
                  <li className="text-2xl py-8">
                    <a href="#contact">Contact</a>
                </li>




                </ul></div>
        </div>


    )
}
export default Navbar