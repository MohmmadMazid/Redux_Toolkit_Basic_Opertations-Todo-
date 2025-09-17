import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";
const initialState = {
  todos: [{ text: "Mazid Mansury", id: nanoid(), completed: false }],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const data = {
        text: action.payload.text,
        id: nanoid(),
        completed: false,
      };
      state.todos.push(data);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((el) => el.id != action.payload);
    },

    clearTodos: (state) => {
      state.todos = [];
    },

    todoCompleted: (state, action) => {
      const todo = state.todos.find((t) => t.id == action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

export const { addTodo, deleteTodo, clearTodos, todoCompleted } =
  todoSlice.actions;

export default todoSlice.reducer;
