import React from 'react'
import { useState } from 'react'

const Eventpage = () => {

    // const [state, setState] = useState(state)

    const [number, setNumber] = useState(0);

    const incerment = () => {
        setNumber(number + 1);
    };

    const decrement= () => {
        if(number > 0){
            setNumber(number - 1);

        }
    };

  return (
    <>
    <button onClick={incerment}>Incerment</button>

    <h1>Number {number}</h1>

    <button onClick={decrement}>Decrement</button>
    
    </>
  );
};

export default Eventpage