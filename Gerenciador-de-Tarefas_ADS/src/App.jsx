import { useState, useEffect } from 'react'
import TaskInput from './TaskInput'
import TaskItem from './TaskItem'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      done: false,
    }
    setTasks(prev => [...prev, newTask])
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const filtered = tasks.filter(t => {
    if (filter === 'pending') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const doneCount = tasks.filter(t => t.done).length

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Minhas Tarefas</h1>
        <p className="subtitle">
          {doneCount} de {tasks.length} concluída{tasks.length !== 1 ? 's' : ''}
        </p>
      </header>

      <TaskInput onAdd={addTask} />

      <div className="filters">
        {[
          { key: 'all', label: 'Todas' },
          { key: 'pending', label: 'Pendentes' },
          { key: 'done', label: 'Concluídas' },
        ].map(f => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="task-list">
        {filtered.length === 0 ? (
          <li className="empty">Nenhuma tarefa aqui 🎉</li>
        ) : (
          filtered.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </ul>
    </div>
  )
}

export default App
