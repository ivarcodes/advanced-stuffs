import { CountContext } from "./Count";
import { useState } from "react";
export const CountProvider = ({children})=>{
    const[count,setCount] = useState(0);

    const increment  = ()=>{
        setCount(prev=>prev+1);

    }

    const decrement = ()=>{
        setCount(prev=>prev-1);
    }
    return(
    
        <CountContext.Provider value={{count,increment,decrement}} >
        {children}
        </CountContext.Provider>
   
    )
}
