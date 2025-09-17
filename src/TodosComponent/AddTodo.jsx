import React from "react";
import { addTodo } from "../features/todoSlice";
import { useDispatch } from "react-redux";
// import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";
const AddTodo = () => {
  const [inputTodo, setInputTodo] = useState("");
  const dispatch = useDispatch();
  const getInputdata = (e) => {
    setInputTodo(e.target.value);
  };
  const handleAddTodo = () => {
    dispatch(addTodo({ text: inputTodo }));
    setInputTodo("");
  };
  return (
    <div>
      <input type="text" onChange={getInputdata} value={inputTodo}></input>
      <button onClick={handleAddTodo}>Add Todo</button>
    </div>
  );
};

export default AddTodo;
