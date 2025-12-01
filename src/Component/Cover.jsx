import React from 'react';
import img from '../assets/assets/hero.png'
import '../index.css'
import cover1 from '../assets/assets/brand/1.png'
import cover2 from '../assets/assets/brand/2.png'
import cover3 from '../assets/assets/brand/3.png'
import cover4 from '../assets/assets/brand/4.png'
import cover5 from '../assets/assets/brand/5.png'
import { motion } from 'framer-motion';
import { SlideUp } from '../assets/animation/animate';
const Cover = () => {
    return (
        <div className='max-w-7xl mx-auto py-4 px-6 md:px-8 gap-10'>
            <div className=' md:flex justify-around items-center '>
                <div className=' text-center md:text-start space-y-6 py-10  '>
                    <motion.h2
                        initial={{ y: 70 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.2 }}


                        className='p text-4xl font-bold '>SKETCH LUXURY <br /> INTERIOR DESIGN</motion.h2>
                    <motion.p
                        initial={{ y: 70 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.5 }}
                        className='text-gray-600  '>Bring your dream to life with one-on-one design help & hand picked products tailored to your style, space and budget.</motion.p>
                    <div

                        className='flex justify-center md:justify-start items-center gap-3'>
                        <motion.button
                            initial={{ y: 70 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8 }} className='cursor-pointer py-2 px-5 border border-black bg-black  font-medium shadow-[5px_5px_0px_0px_rgba(100,100,100)] text-white'>GET STARTED</motion.button>
                        <motion.button
                            initial={{ y: 70 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1.1 }}
                            className=' cursor-pointer duration-400  py-2 px-5 border border-black hover:bg-black text-black font-medium shadow-[5px_5px_0px_0px_rgba(0,0,0)] hover:shadow-[5px_5px_0px_0px_rgba(100,100,100)] hover:text-white'>CONTACT US</motion.button>
                    </div>
                </div>
                <div className='py-10  max-w-[790px]'>
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 0.5 }}
                        src={img} className='md:' alt="" />
                </div>


            </div>
            <div className='flex justify-between text-center'>
                <div
                    className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 justify-center  ' >
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 0.2}}
                        src={cover1} alt="" />
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 0.4 }}
                        src={cover2} alt="" />
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 0.6 }}
                        src={cover3} alt="" />
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 0.8 }}
                        src={cover4} alt="" />
                    <motion.img
                        initial={{ x: 150 }}
                        animate={{ x: 0,opacity:1 }}
                        transition={{ duration: 1.1 }}
                        src={cover5} alt="" />

                </div>
            </div>

        </div>
    );
};

export default Cover;