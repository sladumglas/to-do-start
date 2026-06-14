export function TasksFilter({ filter, changeFilter }) {
  return (
    <ul className="filters">
      <li>
        <button
          className={filter === 'all' ? 'selected' : ''}
          onClick={() => changeFilter('all')}
        >
          All
        </button>
      </li>

      <li>
        <button
          className={filter === 'active' ? 'selected' : ''}
          onClick={() => changeFilter('active')}
        >
          Active
        </button>
      </li>

      <li>
        <button
          className={filter === 'completed' ? 'selected' : ''}
          onClick={() => changeFilter('completed')}
        >
          Completed
        </button>
      </li>
    </ul>
  );
}