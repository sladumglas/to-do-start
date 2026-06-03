import { useState } from 'react';
import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';

const initialTasks = [
  {
    id: 1,
    text: 'Completed task',
    completed: true,
    editing: false,
    createdAt: new Date(),
  },
  {
    id: 2,
    text: 'Editing task',
    completed: false,
    editing: true,
    createdAt: new Date(),
  },
  {
    id: 3,
    text: 'Active task',
    completed: false,
    editing: false,
    createdAt: new Date(),
  },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);
  }

  function startEditing(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          editing: true,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function updateTask(id, newText) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          text: newText,
          editing: false,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  const activeTasksCount = tasks.filter((task) => !task.completed).length;

  return (
    <section className="todoapp">
      <NewTaskForm />

      <section className="main">
        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onStartEditing={startEditing}
          onUpdateTask={updateTask}
        />

        <Footer activeTasksCount={activeTasksCount} />
      </section>
    </section>
  );
}

export default App;