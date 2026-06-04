import React, { useEffect, useState } from 'react'
import PresenterOrderForm from './PresenterOrderForm'

function App() {
  const [formData,setFormData] = useState({
    name:"",
    qty:0,
    deliveryInstructions:"",
    payment:"",
    shipping:"",
    isGift:false,
    giftMsg:""
  })
  const [errorMsgs,setErrorMsg] =  useState({}) 
  //run sideeffect on page load
  useEffect(()=>{
    const savedFormDatajson = sessionStorage.getItem("orderForm")
    
   if(savedFormDatajson){
    const savedFormDataObj = JSON.parse(savedFormDatajson)
    setFormData(savedFormDataObj)}
  },[])

  const inputHandler = (e)=>{
    const {name,value,type,checked} = e.target
    const updatedForm = {
    ...formData,
    [name]: type === "checkbox" ? checked : value
  };

  setFormData(updatedForm);

    sessionStorage.setItem("orderForm",JSON.stringify(updatedForm))

    

  }
  const validateForm = ()=>{
    const newErrors = {};
    if(formData.name.length < 3 || formData.name.length > 10){
      newErrors.nameEr = 'Enter name with > 3 and < 10 chars'
    }
    if(formData.qty == 0 || formData.qty > 5){
      newErrors.qtyEr = 'Enter quanity > 5 and != 0'
    }
    if(!formData.shipping){
      newErrors.shippingEr = 'choose ur shipping choice' 
    }
    setErrorMsg(newErrors)

    if(newErrors.nameEr || newErrors.qtyEr || newErrors.shippingEr){
      return true;
    }
    else{
      return false;
    }

  }
  const submitHandler = (e) =>{
    e.preventDefault();
    if(validateForm()){
      alert("Please fix the errors")
    }
    else{
      alert("order confirmed !!!")
      sessionStorage.removeItem("orderForm");

    setFormData({
      name:"",
      qty:0,
      deliveryInstructions:"",
      payment:"",
      shipping:"",
      isGift:false
    })
  }
    }

  
    return (
      <div>     
      
        <PresenterOrderForm formData={formData}
                            inputHandler= {inputHandler}
                            errorMsgs = {errorMsgs}
                            submitHandler = {submitHandler}
                />
  </div>
    )
}

export default App
