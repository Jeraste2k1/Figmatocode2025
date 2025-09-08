// src/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "/Navbar Brand.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 bg-[#0B0121] text-white px-6 py-2 left-0 w-full ">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div>
          <a href="#" className="text-xl font-bold">
            <img src={logo} alt="logo" />
          </a>
        </div>

        {/* Menu + Buttons (Desktop) */}
        <div className="hidden md:flex items-center">
          <ul className="flex space-x-8 ml-8 pt-2 text-[#ECECEC]">
            <li className="pt-2">
              <a href="#">Features</a>
            </li>
            <li className="pt-2">
              <a href="#">Pricing</a>
            </li>
            <li className="pt-2">
              <a href="#">About Us</a>
            </li>
            <li className="bg-[#ECECEC] hover:bg-[#0B0121] hover:text-[#ECECEC] hover:border hover:border-[#ECECEC] text-black py-2 px-4 rounded-full">
              Download the app
            </li>
            <li className="bg-[#0B0121] hover:bg-[#ECECEC] border border-[#ECECEC] text-[#ECECEC] py-2 px-4 rounded-full hover:text-black">
              Talk to an expert
            </li>
          </ul>
        </div>

        {/* Bouton du menu mobile (Hamburger) */}
        <div className="md:hidden z-50 ">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white bg-[#20035E]" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile en plein écran */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-[#0B0121] text-white z-40 transition-transform transform ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        } md:hidden`}
      >
        {/* NAVBAR FIXÉE EN HAUT DU MENU */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2C2C2C]">
          <a href="#">
            <img src={logo} alt="logo" className="w-32" />
          </a>
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* CONTENU DU MENU */}
        <div className="flex flex-col h-[calc(100%-30px)] px-6 py-8">
          <ul className="flex flex-col space-y-6 text-xl">
            <li>
              <a href="#">Features</a>
            </li>
            <li>
              <a href="#">Pricing</a>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
          </ul>

          {/* Bouton poussé tout en bas */}
          <div className="mt-auto">
            <button className="w-full bg-[#0B0121] border border-[#ECECEC] text-[#ECECEC] py-3 px-4 rounded-full text-lg">
              Talk to an expert
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
