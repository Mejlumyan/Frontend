import { useState } from "react"
import { AddToDo } from "./AddToDo"
import { List } from "./List"

export const ToDoList = () => {

    const [todos, setTodos] = useState([])

    const addItem = ({ text }) => {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false
        }
        setTodos(prev => [...prev, newTodo])
    }

    const removeItem = id => {
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    const toggleCompleted = id => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ))
    }

    return <div className="todo-container">
        <AddToDo onAdd={addItem} existingTodos={todos} />
        <List items={todos} onRemove={removeItem} onToggle={toggleCompleted} />
    </div>
}
