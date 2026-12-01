import { useState } from "react";
import InlineEditor from "../../components/Form/InlineEditor";
import DeleteButton from "../../components/DeleteButton";
import "./TodoItem.css";

export default function TodoItem({ todo, onToggle, onSaveTitle, onDelete }) {
  const [editing, setEditing] = useState(false);

  async function handleSave(title) {
    const saved = await onSaveTitle(todo, title);
    if (saved) setEditing(false);
    return saved;
  }

  return (
    <li className={`todo${todo.completed ? " todo-done" : ""}`}>
      <input
        type="checkbox"
        className="check"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />
      <span className="item-id">#{todo.id}</span>
      {editing ? (
        <InlineEditor initialValue={todo.title} onSave={handleSave} onCancel={() => setEditing(false)} />) : (
        <>
          <span className="todo-title">{todo.title}</span>
          <div className="row-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(true)}>
              Edit
            </button>
            <DeleteButton onConfirm={() => onDelete(todo)} />
          </div>
        </>
      )}
    </li>
  );
}
