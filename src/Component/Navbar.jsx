import React, { useEffect, useState } from 'react';
import logo from '../assets/assets/Logo.png'
import { motion } from 'framer-motion';
import { GiHamburgerMenu } from 'react-icons/gi';
import { AiOutlineClose } from 'react-icons/ai';
const Navbar = () => {
    const [showmenu, setShowmenu] = useState(false)
    const [open, setopren] = useState(false)
    useEffect(()=>{
        if(showmenu){
            document.body.style.overflow = 'hidden'
        }else{
            document.body.style.overflow = 'auto'
        }
         return () =>{
        document.body.style.overflow = 'auto'
       }
    },[showmenu])
    return (
        <>
            <motion.div
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className='max-w-[1400px] mx-auto py-3 '>
                <div className='container flex justify-between items-center py-4 px-6 md:px-8 '>
                    <div className='flex justify-center items-center gap-2'>
                        <img className='w-9' src={logo} alt="" />
                        <h2 className='text-2xl font-bold'>Interior</h2>
                    </div>
                    <div>
                        <ul className='hidden md:flex justify-center gap-12'>
                            <a href="" className=' text-xl font-semibold'>About</a>
                            <a href="" className=' text-xl font-semibold'>Services</a>
                            <a href="" className=' text-xl font-semibold'>Project</a>
                            <a href="" className=' text-xl font-semibold'>Contact</a>
                            <button className=' py-2 px-5 border duration-400 border-black hover:bg-black text-black font-medium shadow-[5px_5px_0px_0px_rgba(0,0,0)] hover:shadow-[5px_5px_0px_0px_rgba(100,100,100)] hover:text-white cursor-pointer'>Try For Free</button>
                        </ul>
                    </div>
                    <div className='md:hidden'>


                        <button className='cursor-pointer' onClick={() => setopren(!open)}>
                            {
                                open ?
                                    <button  onClick={() => setShowmenu(true)}><span className='cursor-pointer'><GiHamburgerMenu className='text-2xl cursor-pointer' /></span></button>
                                    :
                                    <button onClick={() => setShowmenu(false)}><span><AiOutlineClose className='text-2xl cursor-pointer' /></span></button>
                            }
                        </button>
                    </div>
                </div>

            </motion.div>
            <div>
                <div className={`md:hidden ${showmenu ? ' w-[170px]' : 'w-0 h-0'} overflow-hidden  text-center duration-300  bg-gray-200 ml-5 `}>
                    <ul className='flex flex-col justify-center text-center gap-2  px-2 py-5'>
                        <a href="" className=' text-xl font-semibold'>About</a>
                        <a href="" className=' text-xl font-semibold'>Services</a>
                        <a href="" className=' text-xl font-semibold'>Project</a>
                        <a href="" className=' text-xl font-semibold'>Contact</a>
                        <button className=' py-2 px-5 border duration-400 border-black hover:bg-black text-black font-medium  hover:text-white cursor-pointer'>Try For Free</button>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;