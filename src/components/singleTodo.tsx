import React from "react";
import {  SetStateAction } from "react"
import { Todo } from "../model"
import { MdDone} from 'react-icons/md'
import {AiFillDelete, AiFillEdit} from 'react-icons/ai'
import './styles.css'

interface SingleTodoProps{
    todo: Todo
    todos: Todo[]
    setTodos: React.Dispatch<SetStateAction<Todo[]>>
}



const SingleTodo  = ({todo, todos, setTodos} : SingleTodoProps) =>{
    const handleEdit=(id: number) =>{

}

const handleDone=(id: number) =>{
setTodos(todos.map((todo)=> todo.id === id ? {...todo,isDone : !todo.isDone} : todo) )
}

const handleDelete=(id: number) =>{
setTodos(todos.filter((todo) => todo.id !== id))
}
    return (
        <form className="todos__single">
            {
                todo.isDone ? 
                (<s className="todos__single--text">{todo.todo}</s>) :
                (<span className="todos__single--text">{todo.todo}</span>)
            }
            <div>
                <span className="icon" onClick={()=>{handleEdit(todo.id)}}>
                    <AiFillEdit/>
                </span>
                <span className="icon" onClick={()=>{handleDelete(todo.id)}}>
                    <AiFillDelete/>
                </span>
                <span className="icon" onClick={()=>{handleDone(todo.id)}}>
                    <MdDone/>
                </span>
            </div>
        </form>
    )
}

export default SingleTodo