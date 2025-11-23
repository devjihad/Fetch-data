import React from 'react';
import banner from '../../assets/banner.jpg'
import banner1 from '../../assets/banner1.png'
const Banner = () => {
    return (
        <div className='bg-cover bg-center h-[491px] px-10 flex justify-between items-center' style={{backgroundImage:`url(${banner})`}}>
            <div className='w-[60%]'>
            <h3 className='text-7xl text-white font-semibole'>Discover Your Signature Style <span className='text-amber-200'>With us</span></h3>
            </div>
            <div className='w-[40%]'>
                <img className='rounded-2xl opacity-75 h-[450px] w-full' src={banner1} alt="" />
            </div>
        </div>
    );
};

export default Banner;