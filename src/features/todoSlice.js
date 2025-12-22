import { createSlice } from '@reduxjs/toolkit';
import {v4 as uuidv4} from "uuid";

export const todoSlice = createSlice({
    name:"todos",
    initialState:{
        todos: []
    }, 
    reducers:{
        addTodo: (state,action) =>{
            const todoObj = {
            id: uuidv4(),
            title: action.payload.title,
            details: "",
            complated: false,
            }
            state.todos.push(todoObj);
            localStorage.setItem('page', JSON.stringify(state.todos));
        },

        toggleTodo: (state,action) =>{
            const id = action.payload.id;
            const todo = state.todos.find((t)=>{
                return t.id === id;
            });
            if(todo){
                todo.complated = !todo.complated;
            }
            localStorage.setItem('page', JSON.stringify(state.todos));
        },


        updateTodos: (state,action) =>{
            const {selectedTodoId ,updateTodo} = action.payload;
            const todo = state.todos.find((t)=>{
                return t.id === selectedTodoId;
            });
            if(todo){
                todo.title = updateTodo.title;
                todo.details = updateTodo.details;
            }
            localStorage.setItem('page', JSON.stringify(state.todos));
        },

        deleteTodo: (state,action) =>{
            const selectedTodoId = action.payload.selectedTodoId;
            const newToDo = state.todos.filter((t)=>{
                return t.id !== selectedTodoId;
            });
            state.todos = newToDo;
            localStorage.setItem('page', JSON.stringify(state.todos));
        },

        getData: (state,action) =>{
            const data = action.payload.data;
            state.todos = data;
        }
    }

})

export default todoSlice.reducer;
export const { addTodo, toggleTodo, updateTodos , deleteTodo , getData } = todoSlice.actions;