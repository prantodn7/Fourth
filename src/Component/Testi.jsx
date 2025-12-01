import React from 'react';
import men1 from '../assets/assets/man.png'
import men2 from '../assets/men2.png'
import men3 from '../assets/men3.png'
import { motion } from 'framer-motion';

const Testi = () => {
    return (
        <div className=''>
            <div div className='    '>
                <div className=' space-y-10 py-20'>
                    <div className='text-center space-y-3'>
                        <motion.h2
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            transition={{
                                duration: 0.3
                            }}
                            className='p text-4xl font-extrabold' > Words from our coustomers</motion.h2>
                        <motion.p
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8 }}
                            className='text-gray-500'>Bring your dream home to life with one-on-one design <br /> help & hand picked products</motion.p>
                    </div>
                    <div className='bg-black bg-cover py-10 px-10'>
                        <div className=' md:flex justify-center max-w-7xl mx-auto space-y-5 md:space-y-0 items-center gap-5 gap-y-5 '>
                            <motion.div
                                initial={{ x: 100 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.2 }}
                                className='border border-gray-400 space-y-3 group py-10 px-8  duration-300 group hover:bg-white '>
                                <div className='flex justify-start items-center gap-3'>
                                    <div>
                                        <img src={men2} className='rounded-full w-16 h-16' alt='' />
                                    </div>
                                    <div className='space-y-0.5'>
                                        <h5 className='text-white group-hover:text-black font-bold'>John Doe</h5>
                                        <p className='text-xs text-gray-400 group-hover:text-black'>Designer</p>
                                        <span>⭐⭐⭐⭐⭐</span>
                                    </div>
                                </div>
                                <div className='border-b-gray-400 border '></div>
                                <p className='text-white group-hover:text-black'>lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            </motion.div>
                            <motion.div
                                initial={{ x: 100 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                className='border border-gray-400 space-y-3 group py-10 px-8  duration-300  group hover:bg-white'>
                                <div className='flex justify-start items-center gap-3'>
                                    <div>
                                        <img src={men2} className='rounded-full w-16 h-16' alt='' />
                                    </div>
                                    <div>
                                        <h5 className='text-white group-hover:text-black font-bold'>Alex</h5>
                                        <p className='text-xs text-gray-400 group-hover:text-black'>Developer</p>
                                        <span>⭐⭐⭐⭐⭐</span>
                                    </div>
                                </div>
                                <div className='border-b-gray-400 border '></div>
                                <p className='text-white group-hover:text-black'>lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            </motion.div>
                            <motion.div
                                initial={{ x: 100 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className='border border-gray-400 space-y-3 group py-10 px-8  duration-300  group hover:bg-white'>
                                <div className='flex justify-start items-center gap-3'>
                                    <div>
                                        <img src={men2} className='rounded-full w-16 h-16' alt='' />
                                    </div>
                                    <div>
                                        <h5 className='text-white group-hover:text-black font-bold'>George</h5>
                                        <p className='text-xs text-gray-400 group-hover:text-black'>Manager</p>
                                        <span>⭐⭐⭐⭐⭐</span>
                                    </div>
                                </div>
                                <div className='border-b-gray-400 border '></div>
                                <p className='text-white group-hover:text-black'>lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Testi;