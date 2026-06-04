import React, { useState } from 'react'

function Child2INRInput({inrAmount,handleINRChange}) {
    
  return (
    <div>
      <h2>INR input comp</h2>
      <input type="text"
                value={inrAmount}
                placeholder='enter amount in USD'
                onChange={handleINRChange} />
    </div>
  )
}

export default Child2INRInput
