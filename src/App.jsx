import { useState } from 'react';

import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: 'Completed task',
      completed: true,
      createdAt: new Date(),
    },
    {
      id: 2,
      text: 'Active task',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 3,
      text: 'Another active task',
      completed: false,
      createdAt: new Date(),
    },
  ]);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: new Date(),
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(id) {
    const newTasks = tasks.filter(function (task) {
      return task.id !== id;
    });

    setTasks(newTasks);
  }

  function toggleTask(id) {
    const newTasks = tasks.map(function (task) {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(newTasks);
  }

  function saveTask(id, newText) {
    const newTasks = tasks.map(function (task) {
      if (task.id === id) {
        return {
          ...task,
          text: newText,
        };
      }

      return task;
    });

    setTasks(newTasks);
  }

  return (
    <section className="todoapp">
      <NewTaskForm addTask={addTask} />

      <section className="main">
        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          saveTask={saveTask}
        />

        <Footer tasks={tasks} />
      </section>
    </section>
  );
}

export default App;