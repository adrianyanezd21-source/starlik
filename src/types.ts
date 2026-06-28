export type NodeType = 'starlink' | 'phone'

export interface MeshNode {
  id: string
  type: NodeType
  /** Posición en coordenadas del lienzo (0-100 en ambos ejes, porcentaje). */
  x: number
  y: number
  /** Etiqueta legible para el usuario. */
  label: string
}

export interface MeshLink {
  /** id del nodo de origen (más cerca de la fuente Starlink). */
  source: string
  /** id del nodo de destino (más lejos de la fuente). */
  target: string
}

export interface NodeStatus {
  /** Número de saltos desde la fuente Starlink. 0 = el propio Starlink. */
  hops: number
  /** true si el nodo logra conectarse a la red (directa o indirectamente). */
  connected: boolean
  /** Intensidad de señal estimada de 0 a 100. */
  signal: number
}

export type StatusMap = Record<string, NodeStatus>
