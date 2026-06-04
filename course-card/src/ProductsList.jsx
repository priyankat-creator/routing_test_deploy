import ProductsCard from "./ProductsCard"
function ProductsList()
{
    return(
        <div className="container">
            <h2> Available Products</h2>
            <ProductsCard />
            <ProductsCard />
        </div>
    )

}
export default ProductsList