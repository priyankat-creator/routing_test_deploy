import React from 'react'

function ProductCard({product}) {
  return (
    <div  className='w-full p-4 m-4 bg-white shadow-xl rounded-2xl hover:scale-105 shadow-3xl transition duration-300'>
            <img src={product.thumbnail}
                alt={product.title}
                className='w-64 h-40 rounded-2xl shadow-lg object-cover'
            ></img>
            <h3 className='text-xl font-semibold'>{product.title}</h3>
            <h4 className='text-2xl font-bold'>₹ {product.price}</h4>
            <button
            className='border-0 rounded-2xl shadow-xl
            p-3 m-2 bg-blue-400 text-white font-bold hover:bg-blue-600'
            >Add to Cart </button>
          </div>
  )
}

export default ProductCard
