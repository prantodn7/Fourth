import React from 'react';
import banner from '../assets/assets/banner.png'
import '../index.css'
import { motion } from 'framer-motion';

const Believe = () => {
    return (
        <div className='max-w-7xl mx-auto py-4 px-6 '>
            <div className='md:flex justify-between items-center'>
                <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <img src={banner} alt="" />
                </motion.div>
                <div className='space-y-5'>
                    <motion.h2
                        initial={{ y: 100,opacity:0 }}
                        animate={{ y: 0,opacity:1 }}
                        transition={{ duration: 0.5 }}
                        className='p text-4xl font-bold'>We Believe that a team <br /> makes any project better</motion.h2>
                    <motion.p
                        initial={{ y: 100,opacity:0 }}
                        animate={{ y: 0,opacity:1 }}
                        transition={{ duration: 0.8 }}
                    >Lorem ipsum dolor, sit amet consectetur adipisicing elit Suscipit  earum accusantiumtempore nam aliquid</motion.p>
                    <motion.button
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1.1 }}
                        className=' py-2 px-5 border border-black bg-black  font-medium  shadow-[5px_5px_0px_0px_rgba(100,100,100)] text-white cursor-pointer'>Discover Now</motion.button>
                </div>
            </div>
        </div>
    );
};

export default Believe;