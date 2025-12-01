import React from 'react';
import '../index.css'
import logo from '../assets/assets/Logo.png'

const Footer = () => {
    return (
        <div>
            <div className='max-w-7xl mx-auto p-5 '>
                <div className='text-center py-20 space-y-5 '>
                    <h2 className='text-3xl font-extrabold p'>Subsribe to our Newsletter</h2>
                    <p className='text-gray-500 textarea-md'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sed <br />libero doloremque ab eum!</p>
                    <div className='flex justify-center gap-0'>
                        <input type="text" className='border border-gray-500 px-7 py-3'/>
                        <button className='cursor-pointer bg-black bg-cover text-white h-13.5 w-30'>SUBSCRIBE</button>
                    </div>
                </div>
                <div className='md:flex gap-x-32 gap-y-10 '>
                    <div className='space-y-3'>
                        <div className='flex justify-start  gap-2'>
                            <img className='w-7' src={logo} alt="" />
                            <h2 className='text-2xl font-bold'>Interior</h2>
                        </div>
                        <p className='text font-semibold'>Greater Noida, Uttar Pradesh, India</p>
                        <p className='text font-semibold'>@ 2024 TCJ All rights reserved</p>
                    </div>
                    <div className='grid grid-cols-2 md:grid-cols-3  gap-x-32 gap-y-5 pt-5 md:pt-0'>
                         <div className='space-y-2'>
                        <h2 className='text-xl font-semibold'>About us</h2>
                        <p className='font-normal'>Our Story</p>
                        <p className='font-normal'>Designer</p>
                        <p className='font-normal'>Craftmanship</p>
                        <p className='font-normal'>Sustainability</p>
                    </div>
                    <div className='space-y-2'>
                        <h2 className='text-xl font-semibold'>Support</h2>
                        <p className='font-normal'>FAQ's</p>
                        <p className='font-normal'>Shipping & Returns</p>
                        <p className='font-normal'>Care Guide</p>
                        <p className='font-normal'>Guaranty</p>
                    </div>
                    <div className='space-y-2'>
                        <h2 className='text-xl font-semibold'>Contact us</h2>
                        <p>+91 123456789</p>
                        <p>Email</p>
                    </div>
                    </div>
                </div>
                <div className='border-b border-gray-600 pt-5'></div>
                 <p className='font-semibold textarea-md text-center py-5 mb-5'>© 2023 TCJ. All rights reserved</p>
            </div>
        </div>

    );
};

export default Footer;