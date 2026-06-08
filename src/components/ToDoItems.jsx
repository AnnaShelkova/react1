import { useState, useEffect } from 'react';

const ToDoItems = ({ tasks, onToggle, onSubmit }) => {
  const [localChecked, setLocalChecked] = useState({});

  // Синхронизация localChecked с tasks при изменении списка (добавление/удаление)
  useEffect(() => {
    const newChecked = {};
    tasks.forEach(task => {
      newChecked[task.id] = localChecked.hasOwnProperty(task.id) ? localChecked[task.id] : task.completed;
    });
    setLocalChecked(newChecked);
  }, [tasks]);

  const handleCheckboxChange = (taskId) => {
    setLocalChecked(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const handleSubmit = () => {
    tasks.forEach(task => {
      const newCompleted = localChecked[task.id];
      if (newCompleted !== task.completed) {
        onToggle(task.id, newCompleted);
      }
    });
    onSubmit();
  };

  return (
    <div className="todo-items">
      <ul className="todo-list">
        {tasks.map(task => (
          <li key={task.id} className={localChecked[task.id] ? 'completed' : ''}>
            <label>
              <input
                type="checkbox"
                checked={localChecked[task.id] || false}
                onChange={() => handleCheckboxChange(task.id)}
              />
              {task.text}
            </label>
          </li>
        ))}
      </ul>
      <button className="submit-btn" onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default ToDoItems;