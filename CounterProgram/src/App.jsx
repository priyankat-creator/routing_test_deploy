import React from "react";
import { useState } from "react";

const App = () => {
  const [offers, setOffers] = useState([
    "flat 20% off on first order",
    "free delivery on 1000 above shopping",
  ]);
  const addNewOffer = ()=>{
    setOffers([...offers, "SBI credit  card to get 15% disc","use wallet balance t o claim cashback of 500"])
  }

  return( 
  <div>
    <h1> Todays Exiting Offers</h1>
    <ul>
    {offers.map((item,index)=>(
      <li key = {index} >
        {item}

      </li>
      

    )

    )}
    </ul>
    <button onClick={addNewOffer}>
      Load new offers
    </button>


  </div>);
};

export default App;
