import React from 'react'
import {Menu,X} from "lucide-react"
import { useState } from 'react'
import logo from "../assets/logo.png"
import { navItems } from '../constants'
const Navbar = () => {
    const[mobileDrawerOpen,setMobileDrawerOpen] = useState(false)
    const toggleNavbar = ()=>{
        setMobileDrawerOpen(!mobileDrawerOpen)
    }
  return (
   <nav className="sticky top-0 z-50 backdrop-blur-lg border-b border-neutral-700/80 py-3">
    <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
            <div className="flex items-center shrink-0">
            <img className='h-10 w-10 mr-2'src={logo} alt="" />
            <span className="text-xl tracking-tight">VirtualR</span>
            </div>
            <ul className='hidden lg:flex ml-14 space-x-12'>
                {navItems.map((items,index)=> (
                    <li key={index}>
                        <a href={items.href}>{items.label}</a>
                    </li>
                ))}
            </ul>
            <div className="hidden lg:flex justify-center items-center space-x-12">
                <a href="#" className='py-2 px-3 border rounded-md'>Sign In</a>
                <a href="#" className= "bg-[linear-gradient(to_right,var(--color-orange-500),var(--color-orange-800))] hover:bg-[linear-gradient(to_right,var(--color-orange-600),var(--color-orange-900))] py-2 px-3">
                    Create an Account
                </a>
            </div>
            <div className="lg:hidden md:flex flex-col justify-end">
                <button onClick={toggleNavbar}>
                    {mobileDrawerOpen ? <X/> : <Menu/>}
                </button>
            </div>
        </div>

        {mobileDrawerOpen &&(
            <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul>
                {navItems.map((item,index)=>(
                   <li key={index} className='py-4'>
                    <a href={item.href}>
                        {item.label}
                    </a>
                   </li>
                ))}
                
            </ul>
             <div className="flex space-x-6">
                <a href="#" className='py-2 px-3 border rounded-md'>Sign In</a>
                <a href="#" className='py-2 px-3 rounded-md bg-[linear-gradient(to_right,var(--color-orange-500),var(--color-orange-800))] hover:bg-[linear-gradient(to_right,var(--color-orange-600),var(--color-orange-900))] '>
                    Create an Account
                </a>
            </div>
          </div>
        )}
        
           
        </div>
   </nav>
  )
}

export default Navbar
