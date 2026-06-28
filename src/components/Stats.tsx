interface StatsProps {
  totalPhones: number
  connectedPhones: number
  maxHops: number
}

export function Stats({ totalPhones, connectedPhones, maxHops }: StatsProps) {
  const offline = totalPhones - connectedPhones
  return (
    <div className="stats" aria-label="Estado de la red">
      <h2 className="panel-title">Estado de la red</h2>
      <div className="stats__grid">
        <div className="stat-card stat-card--ok">
          <span className="stat-card__value">{connectedPhones}</span>
          <span className="stat-card__label">Teléfonos conectados</span>
        </div>
        <div className="stat-card stat-card--off">
          <span className="stat-card__value">{offline}</span>
          <span className="stat-card__label">Sin conexión</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">{totalPhones}</span>
          <span className="stat-card__label">Teléfonos totales</span>
        </div>
        <div className="stat-card stat-card--hops">
          <span className="stat-card__value">{maxHops}</span>
          <span className="stat-card__label">Saltos máximos</span>
        </div>
      </div>
    </div>
  )
}
