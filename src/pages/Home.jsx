
import React from "react"

import Navbar from "../Components/Navbar"
import Hero from "../Components/Hero"
import Activities from "../Components/Activities"
import Booking from "../Components/Booking"
import Gallery from "../Components/Gallery"
import Contact from "../Components/Contact"
import Footer from "../Components/Footer"

function Home() {
  return (
    <div>
      <Navbar/>
<Hero/>
<Activities/>
<Booking/>
<Gallery/>
<Contact/>
<Footer/>
    </div>
  )
}

export default Home
