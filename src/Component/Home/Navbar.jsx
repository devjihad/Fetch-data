import React from 'react';
import logo from '../../assets/logo.png'
import cart from '../../assets/basket_icon.png'
import { Link } from 'react-router-dom';
const Navbar = () => {
    return (
        <div className='flex justify-between items-center px-10 py-5 font-serif text-white'> 
            <img className='w-20 ' src={logo} alt="" />
            <div>
                <ul className='flex gap-5 text-xl'>
                    <Link to={'/'}>Home</Link>
                    <Link to={'/product'}>Product</Link>
                </ul>
            </div>
            <img src={cart} alt="" />
        </div>
    );
};

export default Navbar;