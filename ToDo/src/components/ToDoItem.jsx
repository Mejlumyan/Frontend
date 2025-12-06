export const ToDoItem = ({ text, id, completed, onRemove, onToggle }) => {
    return <div className={`todo-item ${completed ? "completed" : ""}`}>
        <h3>{text}</h3>
        <div className="buttons">
            <button onClick={() => onRemove(id)}>Delete</button>
            <button onClick={() => onToggle(id)}>{completed ? "Cancel" : "Complete"}</button>
        </div>
    </div>
}
