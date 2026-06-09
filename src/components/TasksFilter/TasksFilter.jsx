export function TasksFilter({ filter, changeFilter }) {
  let allClassName = '';
  let activeClassName = '';
  let completedClassName = '';

  if (filter === 'all') {
    allClassName = 'selected';
  }

  if (filter === 'active') {
    activeClassName = 'selected';
  }

  if (filter === 'completed') {
    completedClassName = 'selected';
  }

  function showAll() {
    changeFilter('all');
  }

  function showActive() {
    changeFilter('active');
  }

  function showCompleted() {
    changeFilter('completed');
  }

  return (
    <ul className="filters">
      <li>
        <button className={allClassName} onClick={showAll}>
          All
        </button>
      </li>

      <li>
        <button className={activeClassName} onClick={showActive}>
          Active
        </button>
      </li>

      <li>
        <button className={completedClassName} onClick={showCompleted}>
          Completed
        </button>
      </li>
    </ul>
  );
}