import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';

const completedTask = {
  text: 'Completed task',
  completed: true,
  editing: false,
  createdAt: new Date(),
};

const editingTask = {
  text: 'Editing task',
  completed: false,
  editing: true,
  createdAt: new Date(),
};

const activeTask = {
  text: 'Active task',
  completed: false,
  editing: false,
  createdAt: new Date(),
};

function App() {
  return (
    <section className="todoapp">
      <NewTaskForm />

      <section className="main">
        <TaskList
          completedTask={completedTask}
          editingTask={editingTask}
          activeTask={activeTask}
        />

        <Footer />
      </section>
    </section>
  );
}

export default App;