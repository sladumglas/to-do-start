import { TasksFilter } from '../TasksFilter/TasksFilter';

export function Footer({ tasks }) {
  let activeTasksCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed === false) {
      activeTasksCount = activeTasksCount + 1;
    }
  }

  return (
    <footer className="footer">
      <span className="todo-count">{activeTasksCount} items left</span>

      <TasksFilter />

      <button className="clear-completed">Clear completed</button>
    </footer>
  );
}