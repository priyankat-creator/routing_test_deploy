import React,{ useState } from "react"

function ThemeToggle(){
    const [isDark,setIsDark] = useState(false);
    const handleThemeChange = ()=>{
        setIsDark(isD => !isD)
    }
    return(
        <div className={isDark?"container dark":"container light"}>
            <h1>{isDark ? "Dark 🌑":"Light ☀️ "}Mode</h1>
            <button onClick = {handleThemeChange}>Switch to {isDark ?" Dark" :" Light" }Mode</button>

        </div>
    )
}
export default ThemeToggle