import { ToDoItem } from "./ToDoItem"

export const List = ({ items, onRemove, onToggle }) => {
    return <div className="todo-list">
        <p>{items.length} todos</p>
        {items.map(item =>
            <ToDoItem
                key={item.id}
                onRemove={onRemove}
                onToggle={onToggle}
                {...item}
            />
        )}
    </div>
}
