import PropTypes from 'prop-types';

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

      <button
        className="clear-completed"
        type="button"
        onClick={clearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
}

Footer.defaultProps = {
  activeTasksCount: 0,
  filter: 'all',
  changeFilter: function () {},
  clearCompleted: function () {},
};

Footer.propTypes = {
  activeTasksCount: PropTypes.number,
  filter: PropTypes.string,
  changeFilter: PropTypes.func,
  clearCompleted: PropTypes.func,
};