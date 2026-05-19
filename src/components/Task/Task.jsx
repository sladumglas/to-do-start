import { format } from 'date-fns';

export function Task({ text, completed, editing, createdAt }) {
  let taskClassName = '';

  if (completed) {
    taskClassName = 'completed';
  }

  if (editing) {
    taskClassName = 'editing';
  }

  return (
    <li className={taskClassName}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          defaultChecked={completed}
        />

        <label>
          <span className="description">{text}</span>

          <span className="created">
            created {format(createdAt, 'HH:mm')}
          </span>
        </label>

        <button className="icon icon-edit"></button>
        <button className="icon icon-destroy"></button>
      </div>

      {editing && (
        <input
          type="text"
          className="edit"
          defaultValue={text}
        />
      )}
    </li>
  );
}