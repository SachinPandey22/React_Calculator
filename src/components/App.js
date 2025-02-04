import React, { useState } from "react";
import Display from "./Display";
import ButtonPanel from "./ButtonPanel";
import calculate from "../logic/calculate"; // assume this still works as before
import "./App.css";

function App() {
  const [calcState, setCalcState] = useState({
    previous: null,
    current: null,
    operation: null,
  });

  /* const handleClick = (buttonName) => {
    setCalcState((prevState) => calculate(prevState, buttonName));
  }; */
  const handleClick = (buttonName) => {
    setCalcState((prevState) => {
      const result = calculate(prevState, buttonName);
      // Merge the old state and the result using the React 'spread' syntax
      // From ChatGPT: 
        // ...prevState expands all properties (keys and values) of prevState into a new object.
        // ...result expands all properties of result into that new object. 
        // If a property in result uses the same key as a property in prevState, 
        // the result value overrides the prevState value.
      return { ...prevState, ...result };
    });
  };
  

  return (
    <div className="component-app">
      <Display value={calcState.current || calcState.previous || "0"} />
      <ButtonPanel clickHandler={handleClick} />
    </div>
  );
}

export default App;
