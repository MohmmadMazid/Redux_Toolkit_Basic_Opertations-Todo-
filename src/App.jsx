import "./App.css";
import IncrementByMultiply from "./Countscomponents/IncrementByMultiply";
import IncrementDecrement from "./Countscomponents/IncrementDecrement";
import ShowCounts from "./Countscomponents/ShowCounts";
import { nanoid } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo } from "./features/todoSlice";
import AddTodo from "./TodosComponent/AddTodo";
import { todoCompleted } from "./features/todoSlice";
function App() {
  const todos = useSelector((state) => state.todos.todos);

  const dispatch = useDispatch();
  console.log(todos);
  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <div>
      <div>Hello g</div>
      {/* <ShowCounts />
      <IncrementDecrement />
      <IncrementByMultiply /> */}
      <div>
        <h3>Todo list program</h3>
        <h2>All Todo Will display here : {todos[0].text}</h2>
        <ul>
          {todos.map((el) => {
            return (
              <div key={nanoid()}>
                <li
                  key={nanoid()}
                  style={{
                    display: "inline",
                    margin: "10px",
                    textDecoration: el.completed ? "line-through" : "none",
                  }}
                >
                  {el.text}
                </li>
                <button key={nanoid()} onClick={() => handleDeleteTodo(el.id)}>
                  deleteTodo
                </button>
                <button
                  key={nanoid()}
                  onClick={() => dispatch(todoCompleted(el.id))}
                >
                  Marks As Done
                </button>
              </div>
            );
          })}
        </ul>
      </div>
      <AddTodo />
    </div>
  );
}

export default App;
