import { useState } from "react";


export default function Counter(){
let [counter, setcounter]= useState(0);
const addValue=()=>{
  
    //counter=counter+1;
    setcounter(counter+1)
}
const reset=()=>{
    counter=0
    setcounter(counter)
}



    return(
        <>
        <h3>{counter}</h3>
        <button onClick={addValue}>Add Value</button>
        <button>remove Value</button>
        <button onClick={reset}>reset</button>
        </>
    )
}
