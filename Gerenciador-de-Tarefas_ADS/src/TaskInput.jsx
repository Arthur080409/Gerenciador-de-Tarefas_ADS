import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [value, setValue] = useState('')

  function handleSubmit() {
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="input-row">
      <input
        className="task-input"
        type="text"
        placeholder="Digite uma nova tarefa..."
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="add-btn" onClick={handleSubmit}>
        Adicionar
      </button>
    </div>
  )
}

export default TaskInput
