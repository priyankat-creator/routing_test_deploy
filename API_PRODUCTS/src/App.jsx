import React, { useEffect, useState } from 'react'
import ProductsList from './components/ProductsList'
import SkeletonUI from './components/SkeletonUI';

function App() {
  const [products,setProducts] = useState([])
  const [errorMsg,setErrorMsg] = useState("")
  const [loading,setLoading] = useState(true);

  function getProducts(){
    fetch('https://dummyjson.com/products')
     .then(resp => {
      if(!resp.ok){
        throw new Error("CAnnot f ethc products  from aPI")
      }
      return resp.json();
     })
     .then(data => setProducts(data.products))
     .catch(err=>setErrorMsg(err.message))
     .finally(()=>setLoading(false))
  }
  useEffect(()=>{
    getProducts()
  },[])
  return (
    <>
    {errorMsg && <p className='text-red-600'> {errorMsg}</p>}
    {loading ? (
      <div className='flex flex-wrap gap-6'>
        {[...Array(8)].map((_,index)=>(
          <SkeletonUI key={index} />

        ))}
      </div>

    ):(
<ProductsList products={products} />
    )
    }
    
    </>
  )
}

export default App
