import React from 'react';
import '../index.css'
import { BsBoundingBoxCircles } from 'react-icons/bs';
import { RiMoneyDollarCircleFill } from 'react-icons/ri';
import { LuSquarePen } from 'react-icons/lu';
import { motion } from 'framer-motion';

const Provide = () => {
    return (
        <div className='max-w-7xl mx-auto '>
            <div className='mx-3 space-y-10 py-20'>
                <div className='text-center space-y-3'>
                    <motion.h2
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{
                            duration: 0.3
                        }}
                        className='p text-3xl font-extrabold'>What we provide</motion.h2>
                    <motion.p
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8 }}
                        className='text-gray-500'>Bring your dream home to life with one-on-one design <br /> help & hand picked products</motion.p>
                </div>
                <div className=' md:flex justify-center  space-y-5 md:space-y-0 items-center gap-5 gap-y-5'>
                    <motion.div
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.2 }}
                        className='border space-y-3 group py-10 px-8 hover:bg-black duration-300 hover:shadow-[7px_7px_0px_0px_rgba(100,100,100)]'>
                        <div>
                            <div className=' w-12 h-12 rounded-full border-2 border-neutral-800 group-hover:border-white '>
                                <span className=''><BsBoundingBoxCircles className='group-hover:text-white text-xl text-neutral-800 mx-3 my-3' /></span>
                            </div>
                        </div>
                        <h2 className='text-2xl p font-bold group-hover:text-white'>Luxury Facilities</h2>
                        <p className='text-xs text-gray-600 group-hover:text-white'>Lorem ipsum dolor sit amet, consectetur adipiscing elit,Lorem ipsum dolor sit amet, consectetur</p>
                        <button className='border-b group-hover:text-white'>Learn More</button>
                    </motion.div>
                    <motion.div
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.4 }}
                        className='border space-y-3 group py-10 px-8 hover:bg-black duration-300 hover:shadow-[7px_7px_0px_0px_rgba(100,100,100)]'>
                        <div>
                            <div className=' w-12 h-12 rounded-full border-2 border-neutral-800 group-hover:border-white '>
                                <span className=''><LuSquarePen className='group-hover:text-white text-xl text-neutral-800 mx-3 my-3' /></span>
                            </div>
                        </div>
                        <h2 className='text-2xl p font-bold group-hover:text-white'>Quality Products</h2>
                        <p className='text-xs text-gray-600 group-hover:text-white'>Lorem ipsum dolor sit amet, consectetur adipiscing elit,Lorem ipsum dolor sit amet, consectetur</p>
                        <button className='border-b group-hover:text-white'>Learn More</button>
                    </motion.div>
                    <motion.div
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6 }}
                        className='border space-y-3 group py-10 px-8 hover:bg-black duration-300 hover:shadow-[7px_7px_0px_0px_rgba(100,100,100)]'>
                        <div>
                            <div className=' w-12 h-12 rounded-full border-2 border-neutral-800 group-hover:border-white '>
                                <span className=''><RiMoneyDollarCircleFill className='group-hover:text-white text-xl text-neutral-800 mx-3 my-3' /></span>
                            </div>
                        </div>
                        <h2 className='text-2xl p font-bold group-hover:text-white'>Affordable Price</h2>
                        <p className='text-xs text-gray-600 group-hover:text-white'>Lorem ipsum dolor sit amet, consectetur adipiscing elit,Lorem ipsum dolor sit amet, consectetur</p>
                        <button className='border-b group-hover:text-white'>Learn More</button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Provide;