import React, { useMemo, useState } from "react";
import useData from "../Hooks/usedata";
import { FiLoader } from "react-icons/fi";
import ProductCard from "./ProductCard";
import SearcBar from "./SearcBar";

export default function Home() {
  const { data, error, loading } = useData();

  console.log('data to fetch',data);
  
  
  const [search, setsearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <FiLoader className="animate-spin" size={60} />
      </div>
    );
  }
if (error) {
  return (
    <div className="h-screen flex justify-center items-center">
      {error}
    </div>
  );
}


const filteredProducts = useMemo(() => {
  return data.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
}, [data, search, selectedCategory]);

  return (
    <div className="w-11/12 mx-auto py-5">
     <SearcBar search={search} setsearch={setsearch} />
      <select onChange={(e) => setSelectedCategory(e.target.value)} className="border p-2 mb-4 w-full md:w-1/3">
        <option value="All">All</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="men's clothing">Men's Clothing</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-xl">
            No products found
          </p>
        )}
      </div> 

    </div>
  );
}
