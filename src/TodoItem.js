function TodoItem(props) {
    return (
        <div className="todo-item">

            <span style={{
                textDecoration: props.todo.completed
                    ? "line-through"
                    : "none"
            }}>
                {props.todo.name}
            </span>

            <button
                className="complete-btn"
                onClick={() =>
                    props.updateTodo(props.todo.id)
                }
            >
                {props.todo.completed ? "Undo" : "Complete"}
            </button>

            <button
                className="delete-btn"
                onClick={() =>
                    props.deleteTodo(props.todo.id)
                }
            >
                Delete
            </button>

        </div>
    );
}

export default TodoItem;