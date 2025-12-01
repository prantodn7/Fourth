import React from 'react';
import banner from '../assets/assets/banner2.png'
import { motion } from 'framer-motion';
const Simple = () => {
    return (
        <div >
            <div className='max-w-7xl mx-auto py-4 px-6  md:px-20 lg:px-32 '>
                <div className='md:flex justify-between items-center space-y-10'>

                    <div className='space-y-5'>
                        <motion.h2
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }} className='p text-4xl font-bold'>Simple way to make stylish <br /> living room</motion.h2>
                        <motion.p
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}>Lorem ipsum dolor, sit amet consectetur adipisicing elit Suscipit  earum accusantiumtempore nam aliquid</motion.p>
                        <motion.button
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1.1 }}
                            className=' py-2 px-5 border border-black bg-black  font-medium  shadow-[5px_5px_0px_0px_rgba(100,100,100)] text-white cursor-pointer'>Contact Us</motion.button>
                    </div>
                    <div>
                        <motion.img
                            initial={{ x: 100 }}
                            animate={{ x: 0 }}
                            transition={{ duration: 1.1,  }}
                            src={banner} alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Simple;