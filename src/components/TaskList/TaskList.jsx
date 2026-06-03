import { Task } from '../Task/Task';

export function TaskList({ tasks }) {
  return (
    <ul className="todo-list">
      <Task
        text={tasks[0].text}
        completed={tasks[0].completed}
        editing={tasks[0].editing}
        createdAt={tasks[0].createdAt}
      />

      <Task
        text={tasks[1].text}
        completed={tasks[1].completed}
        editing={tasks[1].editing}
        createdAt={tasks[1].createdAt}
      />

      <Task
        text={tasks[2].text}
        completed={tasks[2].completed}
        editing={tasks[2].editing}
        createdAt={tasks[2].createdAt}
      />
    </ul>
  );
}