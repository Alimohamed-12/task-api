import { useEffect, useState } from "react";

export default function useData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products').then((res)=> res.json()).then((data)=>{
      setData(data)
      setLoading(false)
    })
    .catch((error)=>{
       setError(error.message)
     setLoading(false)
    }
  )
  }, []);
  console.log(data,'data in usedate');
  
  return { data, loading, error };
}

