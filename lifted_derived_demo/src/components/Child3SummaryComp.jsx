import React from 'react'

function Child3SummaryComp({usdAmount,inrAmount}) {
  const  summaryMsg = inrAmount && usdAmount ?`${usdAmount} USD = ${inrAmount} INR`:"Enter Amount ";
    return (
    <div>
      <h2>Conversion Summary</h2>
      <h4>{summaryMsg}</h4>
    </div>
  )
}

export default Child3SummaryComp
