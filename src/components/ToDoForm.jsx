import { useState } from 'react';

const ToDoForm = ({ onAdd }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim() === '') return;
    onAdd(taskText.trim());
    setTaskText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Введите название задачи..."
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default ToDoForm;