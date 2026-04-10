import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    todos: [
        { id: 1, title: "Купить молоко", completed: false, description: "Обязательно 2 литра", priority: "high" },
        { id: 2, title: "Сделать домашку", completed: true, description: "По математике", priority: "medium" }
    ]
};

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        // CREATE
        addTodo: (state, action) => {
            state.todos.push({
                id: Date.now(),
                title: action.payload.title,
                description: action.payload.description || "",
                completed: false,
                priority: action.payload.priority || "medium"
            });
        },

        // READ (не нужен, т.к. useSelector)

        // UPDATE
        toggleTodo: (state, action) => {
            const todo = state.todos.find(t => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },

        updateTodo: (state, action) => {
            const { id, title, description, priority } = action.payload;
            const todo = state.todos.find(t => t.id === id);
            if (todo) {
                todo.title = title;
                todo.description = description;
                todo.priority = priority;
            }
        },

        // DELETE
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(t => t.id !== action.payload);
        },

        // DELETE ALL
        clearAll: (state) => {
            state.todos = [];
        }
    }
});

export const { addTodo, toggleTodo, updateTodo, deleteTodo, clearAll } = todoSlice.actions;
export default todoSlice.reducer;