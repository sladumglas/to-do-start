import { Task } from '../Task/Task';

export function TaskList({ tasks }) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          text={task.text}
          completed={task.completed}
          editing={task.editing}
          createdAt={task.createdAt}
        />
      ))}
    </ul>
  );
}