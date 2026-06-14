import React from 'react'

function ProductCard({ product }) {
  return (
  <div  className=' rounded-lg p-4 shadow' >
            <div className='md:grid col-span-4'>
                <img className='w-full h-52 rounded-sm' src={product.image} alt={product.title} />
                <div>
                    <div className=' text-[14px]  my-2'>Category: {product.category}</div>
                    <div className=' text-[12px] text-gray-600'> title: {product.title}</div>
                </div>
            </div>
        </div>
  )
}
export default React.memo(ProductCard);
