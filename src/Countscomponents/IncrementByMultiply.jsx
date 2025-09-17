// import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { incrementByAmountByMultiply } from "../features/counterSlice";

const IncrementByMultiply = () => {
  //   const [inputValue, setInputValue] = useState(1);
  const dispatch = useDispatch();

  let variable = 0;
  const handleIncrementBySomeValue = (e) => {
    //   let value = Number(e.target.value);
    variable = Number(e.target.value);
    // setInputValue(value);
  };

  const handleButtonClick = () => {
    // dispatch(incrementByAmountByMultiply(inputValue));
    dispatch(incrementByAmountByMultiply(variable));
  };
  return (
    <div>
      <div>
        <h2>Incrementing Counts Value By Multiplying Some value</h2>
        <input type="number" onChange={handleIncrementBySomeValue}></input>
        <button onClick={handleButtonClick}>incrementByAmount</button>
      </div>
    </div>
  );
};

export default IncrementByMultiply;
