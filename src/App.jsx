import { useEffect, useState } from 'react';

import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(function () {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(function (response) {
        return response.json();
      })
      .then(function (todos) {
        const newTasks = [];

        for (let i = 0; i < todos.length; i++) {
          const todo = todos[i];

          newTasks.push({
            id: todo.id,
            text: todo.title,
            completed: todo.completed,
            editing: false,
            createdAt: new Date(),
          });
        }

        setTasks(newTasks);
      });
  }, []);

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
        newTasks.push({
          id: task.id,
          text: task.text,
          completed: !task.completed,
          editing: task.editing,
          createdAt: task.createdAt,
        });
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
        newTasks.push({
          id: task.id,
          text: task.text,
          completed: task.completed,
          editing: true,
          createdAt: task.createdAt,
        });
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
        newTasks.push({
          id: task.id,
          text: newText,
          completed: task.completed,
          editing: false,
          createdAt: task.createdAt,
        });
      } else {
        newTasks.push(task);
      }
    }

    setTasks(newTasks);
  }

  function changeFilter(newFilter) {
    setFilter(newFilter);
  }

  function clearCompleted() {
    const newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].completed === false) {
        newTasks.push(tasks[i]);
      }
    }

    setTasks(newTasks);
  }

  const visibleTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    if (filter === 'all') {
      visibleTasks.push(task);
    }

    if (filter === 'active') {
      if (task.completed === false) {
        visibleTasks.push(task);
      }
    }

    if (filter === 'completed') {
      if (task.completed === true) {
        visibleTasks.push(task);
      }
    }
  }

  let activeTasksCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed === false) {
      activeTasksCount = activeTasksCount + 1;
    }
  }

  return (
    <section className="todoapp">
      <NewTaskForm addTask={addTask} />

      <section className="main">
        <TaskList
          tasks={visibleTasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          startEditTask={startEditTask}
          saveTask={saveTask}
        />

        <Footer
          activeTasksCount={activeTasksCount}
          filter={filter}
          changeFilter={changeFilter}
          clearCompleted={clearCompleted}
        />
      </section>
    </section>
  );
}

export default App;