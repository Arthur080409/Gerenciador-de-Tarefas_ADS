function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <input
        type="checkbox"
        className="task-check"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <span className="task-text" onClick={() => onToggle(task.id)}>
        {task.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Excluir
      </button>
    </li>
  )
}

export default TaskItem
