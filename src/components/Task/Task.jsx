import { useState } from 'react';
import PropTypes from 'prop-types';
import { formatDistanceToNow } from 'date-fns';
import { ru } from 'date-fns/locale';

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
          <span className="created">
            создано{' '}
            {formatDistanceToNow(createdAt, {
              includeSeconds: true,
              locale: ru,
            })}{' '}
            назад
          </span>
        </label>

        <button
          className="icon icon-edit"
          type="button"
          onClick={handleEdit}
        ></button>

        <button
          className="icon icon-destroy"
          type="button"
          onClick={handleDelete}
        ></button>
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

Task.defaultProps = {
  text: '',
  completed: false,
  createdAt: new Date(),
  deleteTask: function () {},
  toggleTask: function () {},
  saveTask: function () {},
};

Task.propTypes = {
  id: PropTypes.number.isRequired,
  text: PropTypes.string,
  completed: PropTypes.bool,
  createdAt: PropTypes.instanceOf(Date),
  deleteTask: PropTypes.func,
  toggleTask: PropTypes.func,
  saveTask: PropTypes.func,
};