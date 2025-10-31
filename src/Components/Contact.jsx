
import React from "react";
import contact from "../assets/contact.jpg"

const Contact=()=>{



    return(

        <div id="contact" className="max-w-[1140px] m-auto w-full p-4 py-16">
            <h2 className="text-center text-gray-700 text-2xl">Send us a Messge </h2>
            <p className="text-center text-gray-700 py-2">We re Standing By n </p>
            <div className="grid md:grid-cols-2"> 
              <img src={contact} alt="" className="w-full md:h-full  object-cover p-2 max-h-[500px] h-[200px]" />  


              <form action="">
                <div className="grid grid-cols-2">
                    <input className="border m-2 p-2" type="text" placeholder="First" />
                    <input className="border m-2 p-2" type="text" placeholder="Last" />
                    <input className="border m-2 p-2" type="email" placeholder="Email" />
                    <input  className="border m-2 p-2" type="tel" placeholder="Phone" />
                    <input  className="border col-span-2 m-2 p-2" type="text" placeholder="Address" />
                    <textarea className="border col-span-2 m-2 p-4"  ></textarea>
                    <button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300 col-span-2 p-2 m-2">Submit</button>




                </div>
              </form>
            </div>

        </div>
    )








}

export default Contact