import { nthPrime } from "../assets/utils/prime";
import { useState , useMemo } from "react";
import "./demo.css"

function Memo(){

    const  [value , setvalue] = useState(0)
    const  [isDarkTheme , setisDarkTheme] = useState(true)
    const memorize = useMemo(() => nthPrime(value) , [value])
    return(
        <>
            
            <div className="container" style={
                isDarkTheme 
                ? {backgroundColor : "black"}
                : {backgroundColor : "lightgray"}
            }>
                
                <h1>Learining use Memo hook</h1>
                <input type="number" name="" id="" onChange={(e) => setvalue(e.target.value)} />
                <h3>nth prime : {nthPrime(value)}</h3>
                <button onClick={(e) => setisDarkTheme(!isDarkTheme)}>Toggle</button>

            </div>
        </>
    )
}

export default Memo