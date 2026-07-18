import { useState , useRef} from "react"
import "./demo.css"

function Demo(){

    let x = 0


    function increase_local(){
        x = x + 1
        console.log(x)
    }

    const [y , updatey] = useState(0)

    function increase_state_variable_ux(){
        updatey(y + 1)
    }
    

    const z = useRef(0) // initial refernce variable with 0
    

    function increase_ref_according_state(){
        z.current = z.current + 1
        console.log(z)
    }
    return(
    <>
        <div className="container">
            <h1>X : {x}</h1>
            <button className="btn" onClick={increase_local}>Increase x</button>

            <h1>Y : {y}</h1>
            <button className="btn" onClick={increase_state_variable_ux}>Increase y</button>

            <h1>Z : {z.current}</h1>
            <button className="btn" onClick={increase_ref_according_state}>Increase z</button>
        </div>
        
    </>
    )
    
}

export default Demo