import { Todo } from "../model"
import SingleTodo from "./singleTodo"
import "./styles.css"


interface TodosProps{
    todos : Todo[]
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const TodoList : React.FC<TodosProps> = ({todos, setTodos}) => {
    return (
    <div className="todos">
        {todos.map(todo =>(
            <SingleTodo todo={todo} key={todo.id} todos={todos}
            setTodos={setTodos}/>
        ))}
    </div>)
}

export default TodoList