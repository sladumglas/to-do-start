import { Task } from '../Task/Task';

export function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onStartEditing,
  onUpdateTask,
}) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          id={task.id}
          text={task.text}
          completed={task.completed}
          editing={task.editing}
          createdAt={task.createdAt}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          onStartEditing={onStartEditing}
          onUpdateTask={onUpdateTask}
        />
      ))}
    </ul>
  );
}