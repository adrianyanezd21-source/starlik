interface ControlsProps {
  range: number
  setRange: (v: number) => void
  maxHops: number
  setMaxHops: (v: number) => void
  showRange: boolean
  setShowRange: (v: boolean) => void
  animate: boolean
  setAnimate: (v: boolean) => void
  onReset: () => void
  onClear: () => void
}

export function Controls({
  range,
  setRange,
  maxHops,
  setMaxHops,
  showRange,
  setShowRange,
  animate,
  setAnimate,
  onReset,
  onClear,
}: ControlsProps) {
  return (
    <div className="controls">
      <h2 className="panel-title">Controles</h2>

      <div className="control">
        <label htmlFor="range">
          Alcance del hotspot
          <span className="control__value">{range}</span>
        </label>
        <input
          id="range"
          type="range"
          min={8}
          max={45}
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
        />
        <p className="control__hint">
          Radio de cobertura de cada teléfono. A mayor alcance, más fácil es
          que un teléfono retransmita a sus vecinos.
        </p>
      </div>

      <div className="control">
        <label htmlFor="hops">
          Máximo de saltos
          <span className="control__value">{maxHops}</span>
        </label>
        <input
          id="hops"
          type="range"
          min={1}
          max={8}
          value={maxHops}
          onChange={(e) => setMaxHops(Number(e.target.value))}
        />
        <p className="control__hint">
          Cuántas veces se puede retransmitir la señal antes de degradarse
          demasiado.
        </p>
      </div>

      <div className="control control--toggles">
        <label className="switch">
          <input
            type="checkbox"
            checked={showRange}
            onChange={(e) => setShowRange(e.target.checked)}
          />
          <span>Mostrar área de cobertura</span>
        </label>
        <label className="switch">
          <input
            type="checkbox"
            checked={animate}
            onChange={(e) => setAnimate(e.target.checked)}
          />
          <span>Animar propagación de señal</span>
        </label>
      </div>

      <div className="control__actions">
        <button type="button" className="btn btn--ghost" onClick={onClear}>
          Quitar teléfonos
        </button>
        <button type="button" className="btn btn--primary" onClick={onReset}>
          Reiniciar escenario
        </button>
      </div>

      <p className="controls__tip">
        💡 Toca o haz clic en un espacio vacío para <strong>añadir</strong> un
        teléfono. Arrástralo para moverlo. Toca un teléfono para{' '}
        <strong>seleccionarlo</strong> y elimínalo con el botón ✕.
      </p>
    </div>
  )
}
