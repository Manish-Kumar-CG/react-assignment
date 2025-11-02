import React, { useState } from "react";
import "./TaskManager.css"

export default function TaskManager() {
    const [tasks, setTasks] = useState<{ id: number; text: string; completed: boolean }[]
    >([]);

    const [input, setInput] = useState("");

    const [filter, setFilter] = useState("all");

    function addTask(e: React.FormEvent) {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed) return;

        setTasks([
            ...tasks,
            { id: Date.now(), text: trimmed, completed: false }
        ]);
        setInput("");
    }

    function toggleTask(id: number) {
        setTasks(tasks =>
            tasks.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function deleteTask(id: number) {
        setTasks(tasks => tasks.filter(task => task.id !== id));
    }

    function clearCompleted() {
        setTasks(tasks => tasks.filter(task => !task.completed));
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    const activeCount = tasks.filter(task => !task.completed).length;

    return (
        <div className="container">
            <form className="task-form" onSubmit={addTask}>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Add new task"
                    className="task-input"
                />
                <button type="submit" className="add-button">
                    Add
                </button>
            </form>

            <div className="filter-buttons">
                <button
                    onClick={() => setFilter("all")}
                    disabled={filter === "all"}
                    className="filter-btn"
                    type="button"
                >
                    All
                </button>
                <button
                    onClick={() => setFilter("active")}
                    disabled={filter === "active"}
                    className="filter-btn"
                    type="button"
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter("completed")}
                    disabled={filter === "completed"}
                    className="filter-btn"
                    type="button"
                >
                    Completed
                </button>
            </div>

            <ul className="task-list">
                {filteredTasks.map(task => (
                    <li key={task.id} className="task-item">
                        <span
                            onClick={() => toggleTask(task.id)}
                            className={`task-text ${task.completed ? "completed" : ""}`}
                            role="button"
                            tabIndex={0}
                            onKeyDown={e => {
                                if (e.key === "Enter" || e.key === " ") {
                                    toggleTask(task.id);
                                }
                            }}
                        >
                            {task.text}
                        </span>
                        <button
                            onClick={() => deleteTask(task.id)}
                            className="delete-btn"
                            type="button"
                            aria-label={`Delete task: ${task.text}`}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
