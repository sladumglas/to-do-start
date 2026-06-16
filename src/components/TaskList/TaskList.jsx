import PropTypes from 'prop-types';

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

TaskList.defaultProps = {
  tasks: [],
  deleteTask: function () {},
  toggleTask: function () {},
  saveTask: function () {},
};

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      text: PropTypes.string,
      completed: PropTypes.bool,
      createdAt: PropTypes.instanceOf(Date),
    })
  ),
  deleteTask: PropTypes.func,
  toggleTask: PropTypes.func,
  saveTask: PropTypes.func,
};