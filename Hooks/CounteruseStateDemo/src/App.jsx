// import { useState } from "react";

// /* 
// Hooks-- allows functional compoenent to use 
//  react features w/o
// wrriting the class components

// special js funcitons
// useState(), useRef(), useEffect(), useContext()
// const [setVaribleStateful,setterMethod ] = useState(initial value)

// whenever a change in value of  state happens-->
//     for every change ned RE-RENDER THE UI
// */
// function App()    // funciton component is  stateless
// {

//   const [count,setCount] = useState(0);

//   const handleBtnClick = ()=>{
//     // count++;

//     setCount(count+1)
//     console.log(`COUNT ${count}`)

//   }

//   return(
//     <div>

//     <p> Count : {count}</p>
//     <button onClick = {handleBtnClick}>
//       Increment
//     </button>
//     </div>
//   )
// }
// export default App


import React from 'react'
import { useState } from 'react'

const App = () => {
  const [name,setName] = useState("Laptop")
  const nameChangeHandler = ()=>{
    setName("Andriod Mobile")
  }

  return (
    <div>
      <p>PRODUCT:{name}</p>
      <button onClick = {nameChangeHandler}>
      Change Product</button>
      
    </div>
  )
}

export default App
