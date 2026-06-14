import React from 'react'

export default function SearcBar({search,setsearch}) {
  return (
    <input
     type="text"
     placeholder="Search products..."
     className=" p-2 rounded-lg my-5 w-full md:w-2/3"
     value={search}
     onChange={(e)=>setsearch(e.target.value)}
       />
  )
}
