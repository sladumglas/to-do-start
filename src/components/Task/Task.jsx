import { useState } from 'react';
import { format } from 'date-fns';

export function Task({
  id,
  text,
  completed,
  editing,
  createdAt,
  onToggleTask,
  onDeleteTask,
  onStartEditing,
  onUpdateTask,
}) {
  const [editedText, setEditedText] = useState(text);

  let taskClassName = '';

  if (completed) {
    taskClassName = 'completed';
  }

  if (editing) {
    taskClassName = 'editing';
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      onUpdateTask(id, editedText);
    }
  }

  return (
    <li className={taskClassName}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={() => onToggleTask(id)}
        />

        <label>
          <span className="description">{text}</span>

          <span className="created">
            created {format(createdAt, 'HH:mm')}
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => onStartEditing(id)}
        ></button>

        <button
          className="icon icon-destroy"
          onClick={() => onDeleteTask(id)}
        ></button>
      </div>

      {editing && (
        <input
          type="text"
          className="edit"
          value={editedText}
          onChange={(event) => setEditedText(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      )}
    </li>
  );
}