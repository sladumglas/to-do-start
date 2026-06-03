import { Task } from '../Task/Task';

export function TaskList({ completedTask, editingTask, activeTask }) {
  return (
    <ul className="todo-list">
      <Task
        text={completedTask.text}
        completed={completedTask.completed}
        editing={completedTask.editing}
        createdAt={completedTask.createdAt}
      />

      <Task
        text={editingTask.text}
        completed={editingTask.completed}
        editing={editingTask.editing}
        createdAt={editingTask.createdAt}
      />

      <Task
        text={activeTask.text}
        completed={activeTask.completed}
        editing={activeTask.editing}
        createdAt={activeTask.createdAt}
      />
    </ul>
  );
}