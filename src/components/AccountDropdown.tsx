"use client"
import React from 'react'
import{useState,useEffect,useRef} from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import{RiAccountCircleFill} from 'react-icons/ri'
import Link from 'next/link'

const AccountDropdown = () => {
   const [isOpenDropdown, setIsOpenDropdown] = useState(false);
        const dropdownRef  = useRef<HTMLDivElement>(null);
    useEffect(() => {
       
        const handleClickOutside= (event:MouseEvent) =>{
if (dropdownRef.current && 
    !dropdownRef.current.contains(event.target as Node)){
  setIsOpenDropdown(false)
}


}


      
    document.addEventListener("mousedown",handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);

        
      
    }, [])
    
  return (
 



    <div className="relative" ref={dropdownRef}>
          <button onClick={() => setIsOpenDropdown(!isOpenDropdown)}>
          <RiAccountCircleFill className='text-2xl items-center justify-content-center'/> 
          </button>

{isOpenDropdown && 

<ul className='bg-gray-100 relative'>

<li><Link href='#'className='absolute left-1/2 -translate-x-1/2 mt-2 w-25 bg-white shadow-lg rounded-lg py-2 z-50 text-center text-sm-center '>Signup</Link></li>


   
</ul>
  
  }


      
    </div>
  )
}

export default AccountDropdown