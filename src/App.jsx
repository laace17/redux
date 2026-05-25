import React, { useState, useEffect } from 'react';
import './App.css';

function TaskItem({ task, toggleTask }) {
  return (
      <li className={task.completed ? 'completed' : ''}>
        <div className="task-info">
        <span className="task-text" onClick={() => toggleTask(task.id)}>
          {task.completed ? '✓ ' : '⭕ '} {task.text}
        </span>
          <span className="task-date">{task.date}</span>
        </div>
        <button className="toggle-btn" onClick={() => toggleTask(task.id)}>
          {task.completed ? 'Вернуть' : 'Выполнить'}
        </button>
      </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      date: new Date().toLocaleDateString('ru-RU', {
        hour: '2-digit', minute:'2-digit'
      })
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task =>
      task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = totalTasks - completedTasks;

  return (
      <div className="app-container">
        <h1>Мои Задачи</h1>

        <form onSubmit={addTask} className="task-form">
          <input
              type="text"
              placeholder="Что нужно сделать?"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">Добавить</button>
        </form>

        <div className="actions-panel">
          <input
              type="text"
              className="search-input"
              placeholder="🔎 Поиск задач..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
          />
          {completedTasks > 0 && (
              <button className="clear-btn" onClick={clearCompleted}>
                🗑️ Очистить выполненные
              </button>
          )}
        </div>

        <div className="stats">
          <span>Всего: {totalTasks}</span>
          <span>В процессе: {activeTasks}</span>
          <span>Готово: {completedTasks}</span>
        </div>

        <ul className="task-list">
          {filteredTasks.map(task => (
              <TaskItem
                  key={task.id}
                  task={task}
                  toggleTask={toggleTask}
              />
          ))}
          {tasks.length === 0 && (
              <p className="empty-state">Задач пока нет. Можно отдыхать!</p>
          )}
          {tasks.length > 0 && filteredTasks.length === 0 && (
              <p className="empty-state">По твоему запросу ничего не найдено.</p>
          )}
        </ul>
      </div>
  );
}