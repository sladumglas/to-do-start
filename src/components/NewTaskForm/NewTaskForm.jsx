import { useState } from 'react';
import PropTypes from 'prop-types';

export function NewTaskForm({ addTask }) {
  const [text, setText] = useState('');

  function handleChange(event) {
    setText(event.target.value);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      if (text.trim() !== '') {
        addTask(text);
        setText('');
      }
    }
  }

  return (
    <header className="header">
      <h1>todos</h1>

      <input
        className="new-todo"
        placeholder="What needs to be done?"
        autoFocus
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </header>
  );
}

NewTaskForm.defaultProps = {
  addTask: function () {},
};

NewTaskForm.propTypes = {
  addTask: PropTypes.func,
};