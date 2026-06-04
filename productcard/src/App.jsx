
import { useState,useEffect } from "react";
import ProductCard from "./components/ProductCard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Products from "./components/Products";


function App() {
  const [isDark,setDark] = useState(false);

  //on page load, only once  after  rendered ui
  useEffect(()=>{
    const  savedTheme = localStorage.getItem("theme");
    if(savedTheme === "dark"){
      setDark(true);

    }
  }, [])

  const themeToggleHandler = () => {
    setDark(isD => {
     const updatedTheme = !isD;
     localStorage.setItem("theme",updatedTheme ? "dark" : "light")
    }
    )}

  
  
  return (
    <div className={isDark ? "dark" : "light"}>
      <Header />

        <button onClick={themeToggleHandler}>
        Switch to {isDark ? "Light ":"Dark "} Mode
      </button>
     {/* <h1>Welcome to My Smart Products Store</h1> */}
     
 
    
    <Home />

    <Products />

    {/* {
      productsList.map((item,index)=>(
        <div key={item.id}>
          <h3>NAME:{item.name}</h3>
          <p>RATING:{item.rating}</p>

        </div>

      )

      )
    } */}

    {/* <ProductCard prod={prodList} /> */}


      
    <Contact />
    <Footer />
      </div>
  );
}
export default App;
