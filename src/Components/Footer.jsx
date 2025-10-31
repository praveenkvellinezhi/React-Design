import React from "react";
import { FaFacebook,FaTwitter,FaGooglePlusG,FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-[1140px] mx-auto px-6 grid md:grid-cols-4 gap-8">

        {/* Logo and Description */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Weekway</h2>
          <p className="text-sm leading-relaxed">
            Weekway helps you plan your perfect trip — from weekend getaways
            to unforgettable journeys. Travel smart, travel happy!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">Destinations</a></li>
            <li><a href="#" className="hover:text-white transition">Packages</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@weekway.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Bengaluru, India</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
             <FaFacebook size={25} className=" mx-4" />
                           <FaTwitter size={25} className="  mx-4 " />
                           <FaGooglePlusG size={25} className="  mx-4" />
                           <FaInstagram size={25} className=" mx-4" /></div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Weekway. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
