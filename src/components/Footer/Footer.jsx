import React from "react";
import "./Footer.css";

export default function Footer({ activeCount, clearCompleted }) {
  return (
    <div className="task-footer">
      <span>{activeCount} tasks left</span>
      <button onClick={clearCompleted} className="clear-btn" type="button">
        Clear completed
      </button>
    </div>
  );
}
