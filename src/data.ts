import type { MeshNode } from './types'

let counter = 0
export function nextPhoneId(): string {
  counter += 1
  return `phone-${Date.now()}-${counter}`
}

/** Escenario inicial: un punto Starlink y varios teléfonos formando una cadena. */
export function initialNodes(): MeshNode[] {
  return [
    { id: 'starlink', type: 'starlink', x: 18, y: 50, label: 'Punto Starlink' },
    { id: 'phone-a', type: 'phone', x: 34, y: 38, label: 'Teléfono 1' },
    { id: 'phone-b', type: 'phone', x: 33, y: 64, label: 'Teléfono 2' },
    { id: 'phone-c', type: 'phone', x: 50, y: 30, label: 'Teléfono 3' },
    { id: 'phone-d', type: 'phone', x: 52, y: 56, label: 'Teléfono 4' },
    { id: 'phone-e', type: 'phone', x: 68, y: 44, label: 'Teléfono 5' },
    { id: 'phone-f', type: 'phone', x: 84, y: 38, label: 'Teléfono 6' },
  ]
}
