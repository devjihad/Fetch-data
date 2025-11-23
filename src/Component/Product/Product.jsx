import React from 'react';

const Product = ({item}) => {
    console.log(item)
    return (
        <div className='text-white bg-zinc-500  p-2 rounded-xl'>
           <img className='w-[90%] h-[300px]' src={item.image} alt="" />
            <div className='bg-zinc-400 rounded-xl p-1'>
                <h2>{item.title}</h2>
                <h2>{item.category}</h2>
                <div>
                    <p>{item.price}</p>
                    <p>{item.rating.rate}</p>
                </div>
            </div>
            <button className='mx-auto block bg-zinc-600 mt-4 px-3 py-1 rounded-xl '>Add to Cart</button>
        </div>
    );
};

export default Product;