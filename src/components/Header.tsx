export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="40" height="40">
              <circle cx="32" cy="42" r="4.5" fill="#ffb703" />
              <path d="M32 42 L18 22" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
              <path d="M32 42 L48 24" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
              <circle cx="18" cy="22" r="3.6" fill="#2dd4bf" />
              <circle cx="48" cy="24" r="3.6" fill="#2dd4bf" />
              <path d="M12 16 q20 -11 40 0" fill="none" stroke="#ffb703" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
              <path d="M19 11 q13 -6 26 0" fill="none" stroke="#ffb703" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
            </svg>
          </span>
          <div className="brand__text">
            <h1>Red Mesh La Guaira</h1>
            <p>Conectividad Starlink comunitaria para emergencias</p>
          </div>
        </div>
        <span className="badge badge--emergency" role="note">
          Demostración · Respuesta ante desastres
        </span>
      </div>
      <p className="site-header__lead">
        Cuando un desastre natural deja sin internet a La Guaira, un solo punto
        Starlink puede conectar a toda una comunidad. Esta demostración muestra
        cómo los teléfonos se convierten en repetidores y forman una{' '}
        <strong>red mesh</strong> que lleva la señal mucho más lejos, salto a
        salto.
      </p>
    </header>
  )
}
