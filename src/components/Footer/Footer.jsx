import { TasksFilter } from '../TasksFilter/TasksFilter';

export function Footer({
  activeTasksCount,
  filter,
  changeFilter,
  clearCompleted,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">{activeTasksCount} items left</span>

      <TasksFilter filter={filter} changeFilter={changeFilter} />

      <button className="clear-completed" onClick={clearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}