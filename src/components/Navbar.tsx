"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { RiAccountCircleFill } from "react-icons/ri";
import { SearchDropdown } from "./SearchDropdown";
import AccountDropdown from "./AccountDropdown";
import CartButton from "./CartButton";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
 

  return (
    <nav className="bg-white fixed top-0 left-0 w-full py-7 shadow-md z-50 items-center">
      <div className="flex items-center justify-content-center justify-between">
        <h1 className="font-bold text-lg ml-5">DOYKAY PHARMACY</h1>
        <ul className=" hidden md:hidden lg:flex space-x-9 text-lg ">
            <li>
              <Link
                href="/"
                className="cursor-pointer relative after:block after:h-[2px] after:bg-black after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
              >
                HOME
              </Link>
            </li>
  

          
          <li>
            <Link
              href="/About"
              className="cursor-pointer text-lg relative after:block after:h-[2px] text-yellow-300 after:bg-yellow-300 after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
            >
              ABOUT
            </Link>
          </li>
          <li>
            <Link
              href="/Contact"
              className="cursor-pointer text-lg relative after:block after:h-[2px] after:bg-black after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
            >
              CONTACT
            </Link>
          </li>
        </ul>

        
        <div className=" hidden md:hidden lg:flex text-xl ml-10 space-x-6 items-center mr-7">
       <SearchDropdown/>
       
        <AccountDropdown/> 
          
 <CartButton/>
        </div>

     
        <button
          className="lg:hidden text-3xl ml-auto"
          onClick={() => setIsOpen((prev) =>!prev)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      
      {isOpen && (
        <div className="lg:hidden mt-4 space-y-4 bg-white p-4 rounded-lg shadow">
          <ul className="space-y-2">
            
            <li>
              <Link
                href="#"
                className="cursor-pointer relative after:block after:h-[2px] after:bg-black after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
              >
                SHOP 
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="cursor-pointer relative after:block after:h-[2px] after:bg-black after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
              >
                ABOUT 
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="cursor-pointer relative after:block after:h-[2px] after:bg-black after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100"
              >
                CONTACT
              </Link>
            </li>
          </ul>

          <div className="flex justify-around text-xl pt-4 border-t border-gray-300">
         <SearchDropdown/>
      <AccountDropdown/>
 <CartButton/>
          </div>
        </div>
      )}

          
     

    </nav>
  );
};

export default Navbar;
