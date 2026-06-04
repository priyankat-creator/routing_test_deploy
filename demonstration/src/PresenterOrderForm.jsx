import React from 'react'

function PresenterOrderForm({formData,inputHandler,submitHandler,errorMsgs}) {
  return (
    <div>
       <form onSubmit={submitHandler}>
      <h2>ORder details confirmation form </h2>
      <input type="text"
            name = "name"
            value={formData.name}
            placeholder='Enter name'
            onChange={inputHandler} />
        <br /><br />
        {errorMsgs.nameEr && <p style={{color:"red"}}>{errorMsgs.nameEr}</p>}

        <input  type="number"
                name="qty"
                value={formData.qty}
                onChange={inputHandler} />
          <br /><br />
          <textarea name="deliveryInstructions"
                    value={formData.deliveryInstructions}
                    placeholder = "enter delivery isntructions"
                    onChange={inputHandler} />
            <br /><br />
        <label>Choose payment mode
            <select name='payment' value={formData.payment}
                  onChange={inputHandler} >
                    <option value=''>Selct the payment mode</option>
                    <option value='credit card'>CARD</option>
                    <option value='cod'>CASH ON DELIVERY</option>
                  </select>
            </label>
            <br /><br />

            <label>
              Choose shipping method
              <input type = "radio"
                      name = 'shipping'
                      value = "Standard Delivery (3-5 days) - Free"
                      checked ={formData.shipping === "Standard Delivery (3-5 days) - Free"}
                      onChange={inputHandler} />
                  <label>Standard Delivery (3-5 days) - Free</label>
                  <br />
                
                <input  type = "radio"
                        name="shipping"
                        value = "Express Delivery (1 day) - ₹100"
                        checked = {formData.shipping === 'Express Delivery (1 day) - ₹100'}
                        onChange={inputHandler} />
                      <label>Express Delivery (1 day) - ₹100</label>
            </label>

            <br /> <br />
            {errorMsgs.shippingEr && <p style={{color:"red"}}>{errorMsgs.shippingEr}</p>}
            <input type="checkbox"
                  name= 'isGift'
                  checked = {formData.isGift} 
                  onChange={inputHandler}
                  />
            <label>
              Send as Gift
            </label>
            {/* {formData.isGift && <>
            <textarea name="giftMsg"
            value={formData.giftMsg}
            onChange={inputHandler}
            placeholder='enter ur msg while s ending a s gift wrap'
                />
                <p>GIFTMSG:</p>
          
            </>} */}
            <br /><br />
            <button>
              Order Now
            </button>

</form>
            <h2> Kindly  confirm the checkout  details</h2>
            <p>NAME: {formData.name}</p>
            <p>QUANTITY:{formData.qty}</p>
            <p>DELIVERY INSTRUCTIIONS:{formData.deliveryInstructions}</p>
            <p>PAYMENT MODE OPTED: {formData.payment}</p>
            <p>SHIPPING MODE: {formData.shipping}</p>
            <p>GIDT OPTION {formData.isGift ? "SEnt as a GIFT" : "Not slected"}</p>
           
  )
    </div>
  )
}

export default PresenterOrderForm
