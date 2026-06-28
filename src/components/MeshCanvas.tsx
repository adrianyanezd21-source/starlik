import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import type { MeshNode, MeshLink, StatusMap } from '../types'
import { signalColor, signalLabel } from '../mesh'

interface MeshCanvasProps {
  nodes: MeshNode[]
  links: MeshLink[]
  statuses: StatusMap
  range: number
  showRange: boolean
  animate: boolean
  selectedId: string | null
  onSelect: (id: string | null) => void
  onAddNode: (x: number, y: number) => void
  onMoveNode: (id: string, x: number, y: number) => void
  onRemoveNode: (id: string) => void
}

const VIEWBOX = 100

export function MeshCanvas({
  nodes,
  links,
  statuses,
  range,
  showRange,
  animate,
  selectedId,
  onSelect,
  onAddNode,
  onMoveNode,
  onRemoveNode,
}: MeshCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const dragRef = useRef<{ id: string; moved: boolean } | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)

  const byId = new Map(nodes.map((n) => [n.id, n]))

  /** Convierte coordenadas de pantalla a coordenadas del lienzo (0-100). */
  function toCanvasCoords(clientX: number, clientY: number) {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * VIEWBOX
    const y = ((clientY - rect.top) / rect.height) * VIEWBOX
    return { x, y }
  }

  function handleBackgroundClick(e: ReactMouseEvent<SVGSVGElement>) {
    // Solo añadimos si el clic fue directamente sobre el fondo.
    if (e.target !== e.currentTarget) return
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    onAddNode(x, y)
    onSelect(null)
  }

  function handleNodePointerDown(e: ReactPointerEvent, node: MeshNode) {
    e.stopPropagation()
    if (node.type === 'starlink') {
      // El Starlink también se puede arrastrar para reubicar la fuente.
      dragRef.current = { id: node.id, moved: false }
    } else {
      dragRef.current = { id: node.id, moved: false }
    }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }

  function handlePointerMove(e: ReactPointerEvent) {
    const drag = dragRef.current
    if (!drag) return
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    drag.moved = true
    onMoveNode(drag.id, x, y)
  }

  function handlePointerUp(e: ReactPointerEvent, node: MeshNode) {
    e.stopPropagation()
    const drag = dragRef.current
    dragRef.current = null
    if (drag && !drag.moved) {
      // Fue un toque/clic sin arrastre: seleccionar / deseleccionar.
      onSelect(selectedId === node.id ? null : node.id)
    }
  }

  return (
    <div className="mesh-canvas">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
        className="mesh-canvas__svg"
        role="img"
        aria-label="Mapa interactivo de la red mesh"
        onClick={handleBackgroundClick}
        onPointerMove={handlePointerMove}
      >
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#13315c" />
            <stop offset="100%" stopColor="#0b1f3a" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width={VIEWBOX} height={VIEWBOX} fill="url(#bgGlow)" />

        {/* Áreas de cobertura (hotspot) de los nodos conectados */}
        {showRange &&
          nodes.map((node) => {
            const status = statuses[node.id]
            if (!status?.connected) return null
            return (
              <circle
                key={`range-${node.id}`}
                cx={node.x}
                cy={node.y}
                r={range}
                className="coverage"
                fill={signalColor(status.hops, true)}
              />
            )
          })}

        {/* Enlaces del árbol de propagación */}
        {links.map((link) => {
          const a = byId.get(link.source)
          const b = byId.get(link.target)
          if (!a || !b) return null
          const targetStatus = statuses[link.target]
          const color = signalColor(targetStatus?.hops ?? 99, true)
          return (
            <g key={`link-${link.source}-${link.target}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={color}
                strokeWidth={0.7}
                strokeOpacity={0.85}
                strokeLinecap="round"
              />
              {animate && (
                <circle r={1.1} fill="#e0fbfc">
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                  />
                </circle>
              )}
            </g>
          )
        })}

        {/* Nodos */}
        {nodes.map((node) => {
          const status = statuses[node.id]
          const connected = status?.connected ?? false
          const color = signalColor(status?.hops ?? 99, connected)
          const isStarlink = node.type === 'starlink'
          const isSelected = selectedId === node.id
          const radius = isStarlink ? 3.6 : 2.6

          return (
            <g
              key={node.id}
              className={`node ${connected ? '' : 'node--off'} ${
                isSelected ? 'node--selected' : ''
              }`}
              transform={`translate(${node.x} ${node.y})`}
              onPointerDown={(e) => handleNodePointerDown(e, node)}
              onPointerUp={(e) => handlePointerUp(e, node)}
              onPointerEnter={() => setHoverId(node.id)}
              onPointerLeave={() => setHoverId(null)}
              style={{ cursor: 'grab' }}
            >
              {/* halo de pulso para la fuente */}
              {isStarlink && (
                <circle r={radius} className="node__pulse" fill="#ffb703" />
              )}

              {isSelected && (
                <circle
                  r={radius + 1.6}
                  fill="none"
                  stroke="#e0fbfc"
                  strokeWidth={0.5}
                  strokeDasharray="1.5 1.2"
                  className="node__ring"
                />
              )}

              <circle
                r={radius}
                fill={color}
                stroke="#04101f"
                strokeWidth={0.5}
              />

              {isStarlink ? (
                <text className="node__icon" y={1.3} textAnchor="middle">
                  📡
                </text>
              ) : (
                <text className="node__icon node__icon--phone" y={0.9} textAnchor="middle">
                  📱
                </text>
              )}

              {/* Etiqueta al pasar el cursor o seleccionar */}
              {(hoverId === node.id || isSelected) && (
                <g transform="translate(0 -5.2)" pointerEvents="none">
                  <rect
                    x={-12}
                    y={-3.4}
                    width={24}
                    height={4.6}
                    rx={1}
                    fill="#04101f"
                    opacity={0.9}
                  />
                  <text className="node__tip" y={0} textAnchor="middle">
                    {node.label} · {signalLabel(status?.hops ?? 99, connected)}
                  </text>
                </g>
              )}

              {/* Botón de eliminar para el nodo seleccionado (solo teléfonos) */}
              {isSelected && !isStarlink && (
                <g
                  transform="translate(4 -4)"
                  className="node__delete"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    onRemoveNode(node.id)
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <circle r={2.2} fill="#ef4444" stroke="#04101f" strokeWidth={0.4} />
                  <text className="node__delete-x" textAnchor="middle" y={0.9}>
                    ✕
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>

      <p className="mesh-canvas__hint">
        Toca un espacio vacío para añadir un teléfono · arrastra para mover ·
        selecciona y pulsa ✕ para eliminar
      </p>
    </div>
  )
}
