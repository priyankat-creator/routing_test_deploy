function Test(){
    const productsList = [
        { name:"shoes",price:987,qty:2},
        {name:"lipstick",price:8765,qty:4}
    ]
    return(
        <div>
            {
            productsList.map((item,index)=>(
                <div key={index}>
                    <h3>PRODUCT:{item.name}</h3>
                    <p>PRICe:{item.price}</p>
                    <p>Total PRICe:{item.price * item.qty}</p>
                </div>

            ))
            }
        </div>
    )
}
export default Test