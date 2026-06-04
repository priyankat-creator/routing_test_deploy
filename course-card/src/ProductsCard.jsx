import Rating from "./Rating";
function ProductsCard(){
     const price = 89999;

    return(
       
        <div className="card">
            <h3>Laptop</h3>
            <p>PRICE:{price} </p>
            <Rating />
            <button>Add to Cart</button>

            
        </div>
    )


}
export default ProductsCard