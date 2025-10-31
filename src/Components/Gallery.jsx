
import React from "react";
import Gallery1 from "../assets/Gallery1.jpg";
import Gallery2 from "../assets/Gallery.2.jpg";

import Gallery3 from "../assets/Gallery.3.jpg";
import Gallery4 from "../assets/Gallery4.jpg";
import Gallery5 from "../assets/Gallery5.jpg";
import Resort from "../assets/Resort4.jpg"




const Gallery= ()=>{


    return(
        <div id="Gallery" className="max-w-[1140px] m-auto w-full px-4 py-16">
            <h2 className="text-center text-gray-700 p-4 text-4xl">Gallery</h2>
            <div className="grid sm:grid-cols-5  gap-4">
                <div className="sm:cols-span-3 col-span-2 row-span-2">
                    <img className="w-full h-full object-cover"  src={Gallery1} alt="" />
                </div>
                <div>
                    <img className="w-full h-full object-cover" src={Resort} alt="" />
                </div>
                <div>
                    <img className="w-full h-full object-cover" src={Gallery2} alt="" />
                </div>
                <div>
                    <img className="w-full h-full object-cover" src={Gallery4} alt="" />
                </div>
                <div>
                    <img className="w-full h-full object-cover" src= { Gallery5} alt="" />
                </div>
            </div>

        </div>
    )


}

export default Gallery