import { Task } from '../Task/Task';

export function TaskList({ tasks, deleteTask, toggleTask, saveTask }) {
  return (
    <ul className="todo-list">
      {tasks.map(function (task) {
        return (
          <Task
            key={task.id}
            id={task.id}
            text={task.text}
            completed={task.completed}
            createdAt={task.createdAt}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            saveTask={saveTask}
          />
        );
      })}
    </ul>
  );
}