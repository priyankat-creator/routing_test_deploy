import React from 'react'
import Child1USDInput from './Child1USDInput';
import Child2INRInput from './Child2INRInput';
import Child3SummaryComp from './Child3SummaryComp';
import { useState } from 'react';

function LiftedParent() {
    const [inrAmount,setINRAmount] = useState("")
    const [usdAmount,setUsdAmount] = useState("")

    const handleINRChange = (event)=>{
        const enteredINRAmt = event.target.value;
        setINRAmount(enteredINRAmt);

        const usdConverted = enteredINRAmt / 83;
        setUsdAmount(usdConverted);
    }
    
    const handleUSDChange = (event)=>{
        const enteredUSDAmt = event.target.value;
        setUsdAmount(enteredUSDAmt);

        const inrConverted = enteredUSDAmt * 83;
        setINRAmount(inrConverted)
    }
  return (
    <div>
      <Child1USDInput usdAmount={usdAmount} handleUSDChange={handleUSDChange} />
      <Child2INRInput inrAmount={inrAmount} handleINRChange={handleINRChange}  />
      <Child3SummaryComp usdAmount={usdAmount} inrAmount={inrAmount} />
    </div>
  )
}

export default LiftedParent
