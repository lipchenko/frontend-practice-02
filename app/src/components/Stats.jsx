import React from 'react'

export default function Stats({ items }) {
  const total = items.length
  const completed = items.filter(i => i.status).length
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  const categoryStats = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="statistics">
      <h2>📊 Статистика</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{total}</div>
          <div className="stat-label">Всего записей</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completed}</div>
          <div className="stat-label">Выполнено</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{percentage}%</div>
          <div className="stat-label">Процент выполнения</div>
        </div>
      </div>

      <div className="category-stats">
        <h3>Записи по категориям:</h3>
        {Object.keys(categoryStats).length === 0 ? (
          <p>Нет записей для отображения</p>
        ) : (
          <ul>
            {Object.entries(categoryStats).map(([category, count]) => (
              <li key={category}>
                <span className="category-name">{category}:</span>
                <span className="category-count">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}