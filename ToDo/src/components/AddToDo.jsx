import { useState } from "react"

export const AddToDo = ({ onAdd, existingTodos }) => {
    const [text, setText] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmedText = text.trim()

        if (!trimmedText) {
            return setError("Please enter a task!")
        }

        const exists = existingTodos.some(todo => todo.text.toLowerCase() === trimmedText.toLowerCase())
        if (exists) {
            return setError("This task already exists!")
        }

        setError("")
        onAdd({ text: trimmedText })
        setText("")
    }

    return <div className="add-todo">
        <h3>Add ToDo</h3>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Enter new task"
            />
            <button type="submit">Add</button>
        </form>
    </div>
}