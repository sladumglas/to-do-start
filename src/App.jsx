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
        const newTasks = todos.map(function (todo) {
          return {
            id: todo.id,
            text: todo.title,
            completed: todo.completed,
            createdAt: new Date(),
          };
        });

        setTasks(newTasks);
      });
  }, []);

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

  function changeFilter(newFilter) {
    setFilter(newFilter);
  }

  function clearCompleted() {
    const newTasks = tasks.filter(function (task) {
      return task.completed === false;
    });

    setTasks(newTasks);
  }

  const visibleTasks = tasks.filter(function (task) {
    if (filter === 'active') {
      return task.completed === false;
    }

    if (filter === 'completed') {
      return task.completed === true;
    }

    return true;
  });

  const activeTasks = tasks.filter(function (task) {
    return task.completed === false;
  });

  return (
    <section className="todoapp">
      <NewTaskForm addTask={addTask} />

      <section className="main">
        <TaskList
          tasks={visibleTasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          saveTask={saveTask}
        />

        <Footer
          activeTasksCount={activeTasks.length}
          filter={filter}
          changeFilter={changeFilter}
          clearCompleted={clearCompleted}
        />
      </section>
    </section>
  );
}

export default App;