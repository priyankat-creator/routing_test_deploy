import React, { useState } from 'react'

function Child1USDInput({usdAmount,handleUSDChange}) {
    
  return (
    <div>
        <h2>USD Input</h2>
      <input type="text"
                value={usdAmount}
                placeholder='enter amount in USD'
                onChange={handleUSDChange} />
    </div>
  )
}

export default Child1USDInput
