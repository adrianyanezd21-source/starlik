const items = [
  { color: '#ffb703', label: 'Fuente Starlink (0 saltos)' },
  { color: '#22c55e', label: 'Señal excelente (1 salto)' },
  { color: '#84cc16', label: 'Buena (2 saltos)' },
  { color: '#eab308', label: 'Media (3 saltos)' },
  { color: '#f97316', label: 'Débil (4 saltos)' },
  { color: '#ef4444', label: 'Muy débil (5+ saltos)' },
  { color: '#64748b', label: 'Sin conexión' },
]

export function Legend() {
  return (
    <div className="legend" aria-label="Leyenda de calidad de señal">
      {items.map((item) => (
        <span className="legend__item" key={item.label}>
          <span
            className="legend__dot"
            style={{ background: item.color }}
            aria-hidden="true"
          />
          {item.label}
        </span>
      ))}
    </div>
  )
}
