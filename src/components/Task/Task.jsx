import { useState } from 'react';
import { format } from 'date-fns';

export function Task({
  id,
  text,
  completed,
  createdAt,
  deleteTask,
  toggleTask,
  saveTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  let taskClassName = '';

  if (completed) {
    taskClassName = 'completed';
  }

  if (isEditing) {
    taskClassName = 'editing';
  }

  function handleToggle() {
    toggleTask(id);
  }

  function handleDelete() {
    deleteTask(id);
  }

  function handleEdit() {
    setEditText(text);
    setIsEditing(true);
  }

  function handleChange(event) {
    setEditText(event.target.value);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      if (editText.trim() !== '') {
        saveTask(id, editText);
        setIsEditing(false);
      }
    }
  }

  return (
    <li className={taskClassName}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
        />

        <label>
          <span className="description">{text}</span>
          <span className="created">created {format(createdAt, 'HH:mm')}</span>
        </label>

        <button className="icon icon-edit" onClick={handleEdit}></button>
        <button className="icon icon-destroy" onClick={handleDelete}></button>
      </div>

      <input
        type="text"
        className="edit"
        value={editText}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </li>
  );
}