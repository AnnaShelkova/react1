// src/App.js
import React from 'react';
import './App.css';
import TasksComponent from './Lab1';   // ← новая строка

function App() {
  return (
    <div className="App">
      {/* Если у вас уже есть какой-то контент, он остаётся */}
      <h1>Лабораторная работа 1</h1>
      
      {}
      <TasksComponent />
    </div>
  );
}

export default App;