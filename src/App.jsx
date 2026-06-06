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
  ]);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
      editing: false,
      createdAt: new Date(),
    };

    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      newTasks.push(tasks[i]);
    }

    newTasks.push(newTask);

    setTasks(newTasks);
  }

  function deleteTask(id) {
    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id !== id) {
        newTasks.push(tasks[i]);
      }
    }

    setTasks(newTasks);
  }

  function toggleTask(id) {
    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];

      if (task.id === id) {
        const newTask = {
          id: task.id,
          text: task.text,
          completed: !task.completed,
          editing: task.editing,
          createdAt: task.createdAt,
        };

        newTasks.push(newTask);
      } else {
        newTasks.push(task);
      }
    }

    setTasks(newTasks);
  }

  function startEditTask(id) {
    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];

      if (task.id === id) {
        const newTask = {
          id: task.id,
          text: task.text,
          completed: task.completed,
          editing: true,
          createdAt: task.createdAt,
        };

        newTasks.push(newTask);
      } else {
        newTasks.push(task);
      }
    }

    setTasks(newTasks);
  }

  function saveTask(id, newText) {
    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];

      if (task.id === id) {
        const newTask = {
          id: task.id,
          text: newText,
          completed: task.completed,
          editing: false,
          createdAt: task.createdAt,
        };

        newTasks.push(newTask);
      } else {
        newTasks.push(task);
      }
    }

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
          startEditTask={startEditTask}
          saveTask={saveTask}
        />

        <Footer tasks={tasks} />
      </section>
    </section>
  );
}

export default App;