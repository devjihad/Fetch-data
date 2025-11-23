import React, { useEffect, useState } from 'react';
import Product from './Product';

const Products = () => {
    const [value, setdata]= useState([])


    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => setdata(data));
    },[])
    return (
        <div className='grid grid-cols-4 gap-5'>
            {
                value.map((item,index)=><Product item={item} key={index}></Product> )
            }
            
        </div>
    );
}

export default Products;