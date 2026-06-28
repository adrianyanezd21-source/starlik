import type { MeshNode, MeshLink, StatusMap } from './types'

/** Distancia euclidiana entre dos nodos en el espacio del lienzo (porcentaje). */
export function distance(a: MeshNode, b: MeshNode): number {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Calcula el estado de la red mesh mediante una búsqueda en anchura (BFS)
 * partiendo del nodo Starlink. Cada teléfono se conecta si está dentro del
 * `range` (radio de alcance del hotspot) de algún nodo ya conectado.
 *
 * Devuelve:
 *  - statuses: saltos, conexión y señal por nodo.
 *  - links: enlaces del árbol de propagación (de la fuente hacia afuera).
 */
export function computeMesh(
  nodes: MeshNode[],
  range: number,
  maxHops: number,
): { statuses: StatusMap; links: MeshLink[] } {
  const statuses: StatusMap = {}
  const links: MeshLink[] = []

  const source = nodes.find((n) => n.type === 'starlink')

  // Inicializa todos los nodos como desconectados.
  for (const node of nodes) {
    statuses[node.id] = { hops: Infinity, connected: false, signal: 0 }
  }

  if (!source) {
    return { statuses, links }
  }

  statuses[source.id] = { hops: 0, connected: true, signal: 100 }

  // BFS: la cola contiene nodos ya conectados desde los que propagamos señal.
  const queue: MeshNode[] = [source]
  const byId = new Map(nodes.map((n) => [n.id, n]))

  while (queue.length > 0) {
    const current = queue.shift()!
    const currentStatus = statuses[current.id]

    // Si ya alcanzamos el máximo de saltos, este nodo no retransmite más.
    if (currentStatus.hops >= maxHops) continue

    for (const candidate of nodes) {
      if (candidate.id === current.id) continue
      if (statuses[candidate.id].connected) continue
      if (distance(current, candidate) > range) continue

      const hops = currentStatus.hops + 1
      statuses[candidate.id] = {
        hops,
        connected: true,
        signal: signalForHops(hops, maxHops),
      }
      links.push({ source: current.id, target: candidate.id })
      queue.push(candidate)
    }
  }

  void byId
  return { statuses, links }
}

/**
 * Modela la degradación de la señal por cada salto adicional.
 * La fuente entrega 100; cada salto reduce la calidad de forma progresiva.
 */
export function signalForHops(hops: number, maxHops: number): number {
  if (hops <= 0) return 100
  // Caída suave: cada salto cuesta una fracción mayor a medida que nos alejamos.
  const ratio = hops / (maxHops + 1)
  const signal = Math.round(100 * Math.pow(1 - ratio, 1.15))
  return Math.max(8, Math.min(100, signal))
}

/** Color asociado a la calidad de señal / número de saltos. */
export function signalColor(hops: number, connected: boolean): string {
  if (!connected) return '#64748b' // gris: sin conexión
  switch (hops) {
    case 0:
      return '#ffb703' // ámbar: fuente Starlink
    case 1:
      return '#22c55e' // verde: excelente
    case 2:
      return '#84cc16' // verde-lima: buena
    case 3:
      return '#eab308' // amarillo: media
    case 4:
      return '#f97316' // naranja: débil
    default:
      return '#ef4444' // rojo: muy débil
  }
}

/** Etiqueta cualitativa de la señal. */
export function signalLabel(hops: number, connected: boolean): string {
  if (!connected) return 'Sin conexión'
  switch (hops) {
    case 0:
      return 'Fuente Starlink'
    case 1:
      return 'Excelente'
    case 2:
      return 'Buena'
    case 3:
      return 'Media'
    case 4:
      return 'Débil'
    default:
      return 'Muy débil'
  }
}
