import React from 'react'
import ProductCard from './ProductCard'

function ProductsList({products}) {
  return (
    <div className='grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6'>
      {products.map((pitem)=>(
        <ProductCard product={pitem} />
      ))

      }

      
    </div>
  )
}

export default ProductsList
