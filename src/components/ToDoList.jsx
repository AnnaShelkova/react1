import { useState } from 'react';
import ToDoForm from './ToDoForm';
import ToDoItems from './ToDoItems';

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'incomplete'
  const [nextId, setNextId] = useState(1);

  const addTask = (text) => {
    const newTask = {
      id: nextId,
      text: text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNextId(nextId + 1);
  };

  const toggleTask = (taskId, newCompleted) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: newCompleted } : task
    ));
  };

  const handleSubmitItems = () => {
    console.log('Changes applied');
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });

  return (
    <div className="todo-container">
      <h3>Список задач (ToDo)</h3>
      <ToDoForm onAdd={addTask} />
      
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>Все</button>
        <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Выполненные</button>
        <button onClick={() => setFilter('incomplete')} className={filter === 'incomplete' ? 'active' : ''}>Невыполненные</button>
      </div>

      <ToDoItems
        tasks={filteredTasks}
        onToggle={toggleTask}
        onSubmit={handleSubmitItems}
      />
    </div>
  );
};

export default ToDoList;