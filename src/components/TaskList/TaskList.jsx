import { Task } from '../Task/Task';

export function TaskList({
  tasks,
  deleteTask,
  toggleTask,
  startEditTask,
  saveTask,
}) {
  const taskElements = [];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    taskElements.push(
      <Task
        key={task.id}
        id={task.id}
        text={task.text}
        completed={task.completed}
        editing={task.editing}
        createdAt={task.createdAt}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        startEditTask={startEditTask}
        saveTask={saveTask}
      />
    );
  }

  return <ul className="todo-list">{taskElements}</ul>;
}