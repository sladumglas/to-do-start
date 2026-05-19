import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';

const tasks = [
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
  return (
    <section className="todoapp">
      <NewTaskForm />

      <section className="main">
        <TaskList tasks={tasks} />
        <Footer />
      </section>
    </section>
  );
}

export default App;