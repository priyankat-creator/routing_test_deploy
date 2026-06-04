function Header(){
    return(
        <div>
            <hr />
            <nav>
                <ul style={{
                display:"flex",gap:"5px",justifyContent:"flex-start",listStyleType:"none"
            }}>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact us</a></li>
                </ul>
            </nav>
            <hr />
        </div>

    )
}
export default Header