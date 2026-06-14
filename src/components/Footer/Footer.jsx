import { TasksFilter } from '../TasksFilter/TasksFilter';

export function Footer({ tasks }) {
  const activeTasks = tasks.filter(function (task) {
    return task.completed === false;
  });

  return (
    <footer className="footer">
      <span className="todo-count">{activeTasks.length} items left</span>

      <TasksFilter />

      <button className="clear-completed">Clear completed</button>
    </footer>
  );
}