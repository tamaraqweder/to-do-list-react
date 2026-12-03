import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList() {

    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");

    // Add Todo
    function addTodo() {

        if (task.trim() === "") {
            return;
        }

        const newTodo = {
            id: Date.now(),
            name: task,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setTask("");
    }

    // Delete Todo
    function deleteTodo(id) {

        setTodos(
            todos.filter(todo => todo.id !== id)
        );
    }

    // Update Todo
    function updateTodo(id) {

        setTodos(
            todos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    }
return (
    <div className="todo-container">

        <h1>My Tasks</h1>

        <p className="subtitle">
            Organize your day, one task at a time.
        </p>

        <div className="input-group">

            <input
                type="text"
                placeholder="Enter a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button
                className="add-btn"
                onClick={addTodo}
            >
                + Add Task
            </button>

        </div>

        {todos.map(todo => (
            <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                updateTodo={updateTodo}
            />
        ))}

    </div>
);
}

export default TodoList;