import PropTypes from 'prop-types';

export function TasksFilter({ filter, changeFilter }) {
  return (
    <ul className="filters">
      <li>
        <button
          className={filter === 'all' ? 'selected' : ''}
          type="button"
          onClick={() => changeFilter('all')}
        >
          All
        </button>
      </li>

      <li>
        <button
          className={filter === 'active' ? 'selected' : ''}
          type="button"
          onClick={() => changeFilter('active')}
        >
          Active
        </button>
      </li>

      <li>
        <button
          className={filter === 'completed' ? 'selected' : ''}
          type="button"
          onClick={() => changeFilter('completed')}
        >
          Completed
        </button>
      </li>
    </ul>
  );
}

TasksFilter.defaultProps = {
  filter: 'all',
  changeFilter: function () {},
};

TasksFilter.propTypes = {
  filter: PropTypes.string,
  changeFilter: PropTypes.func,
};