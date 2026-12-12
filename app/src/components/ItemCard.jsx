import React from 'react'

export default function ItemCard({ item, onToggle, onDelete, onEdit }) {
  const priorityColors = {
    'низкий': '#4caf50',
    'средний': '#ff9800',
    'высокий': '#f44336'
  }

  return (
    <div className={`item-card ${item.status ? 'completed' : ''}`}>
      <div className="item-header">
        <input
          type="checkbox"
          checked={item.status}
          onChange={() => onToggle(item.id)}
          aria-label="Отметить выполнение"
        />
        <h3 className={`item-title ${item.status ? 'completed' : ''}`}>
          {item.title}
        </h3>
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColors[item.priority] }}
        >
          {item.priority}
        </span>
      </div>

      <div className="item-details">
        <span className="category">📁 {item.category}</span>
        <div className="item-actions">
          <button
            onClick={() => onEdit(item)}
            className="btn-edit"
            aria-label="Редактировать"
          >
            ✏️
          </button>
          <button
            onClick={() => {
              if (window.confirm(`Удалить "${item.title}"?`)) {
                onDelete(item.id)
              }
            }}
            className="btn-delete"
            aria-label="Удалить"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}