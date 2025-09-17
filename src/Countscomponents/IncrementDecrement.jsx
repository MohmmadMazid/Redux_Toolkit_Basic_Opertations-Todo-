import React from "react";
import { useDispatch } from "react-redux";
import { decrement, increment } from "../features/counterSlice";
const IncrementDecrement = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        <h2>Increment Buttton </h2>
        <button onClick={() => dispatch(increment())}>click me</button>
      </div>
      <div>
        <h2>Decrement button</h2>
        <button onClick={() => dispatch(decrement())}>click me</button>
      </div>
    </div>
  );
};

export default IncrementDecrement;
