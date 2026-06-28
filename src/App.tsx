import { useMemo, useState, useCallback } from 'react'
import type { MeshNode } from './types'
import { computeMesh } from './mesh'
import { initialNodes, nextPhoneId } from './data'
import { Header } from './components/Header'
import { MeshCanvas } from './components/MeshCanvas'
import { Controls } from './components/Controls'
import { Stats } from './components/Stats'
import { Legend } from './components/Legend'
import { InfoSection } from './components/InfoSection'
import { Footer } from './components/Footer'

export default function App() {
  const [nodes, setNodes] = useState<MeshNode[]>(() => initialNodes())
  const [range, setRange] = useState(22)
  const [maxHops, setMaxHops] = useState(5)
  const [showRange, setShowRange] = useState(true)
  const [animate, setAnimate] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const { statuses, links } = useMemo(
    () => computeMesh(nodes, range, maxHops),
    [nodes, range, maxHops],
  )

  const addPhoneAt = useCallback((x: number, y: number) => {
    setNodes((prev) => {
      const phoneCount = prev.filter((n) => n.type === 'phone').length
      return [
        ...prev,
        {
          id: nextPhoneId(),
          type: 'phone',
          x: Math.max(2, Math.min(98, x)),
          y: Math.max(2, Math.min(98, y)),
          label: `Teléfono ${phoneCount + 1}`,
        },
      ]
    })
  }, [])

  const moveNode = useCallback((id: string, x: number, y: number) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) }
          : n,
      ),
    )
  }, [])

  const removeNode = useCallback((id: string) => {
    setNodes((prev) => {
      const target = prev.find((n) => n.id === id)
      if (!target || target.type === 'starlink') return prev
      return prev.filter((n) => n.id !== id)
    })
    setSelectedId((cur) => (cur === id ? null : cur))
  }, [])

  const reset = useCallback(() => {
    setNodes(initialNodes())
    setSelectedId(null)
  }, [])

  const clearPhones = useCallback(() => {
    setNodes((prev) => prev.filter((n) => n.type === 'starlink'))
    setSelectedId(null)
  }, [])

  const phones = nodes.filter((n) => n.type === 'phone')
  const connectedPhones = phones.filter((n) => statuses[n.id]?.connected)
  const maxReachedHops = Math.max(
    0,
    ...phones
      .map((n) => statuses[n.id]?.hops ?? 0)
      .filter((h) => Number.isFinite(h)),
  )

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="canvas-panel" aria-label="Visualización de la red mesh">
          <MeshCanvas
            nodes={nodes}
            links={links}
            statuses={statuses}
            range={range}
            showRange={showRange}
            animate={animate}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAddNode={addPhoneAt}
            onMoveNode={moveNode}
            onRemoveNode={removeNode}
          />
          <Legend />
        </section>

        <aside className="side-panel">
          <Stats
            totalPhones={phones.length}
            connectedPhones={connectedPhones.length}
            maxHops={maxReachedHops}
          />
          <Controls
            range={range}
            setRange={setRange}
            maxHops={maxHops}
            setMaxHops={setMaxHops}
            showRange={showRange}
            setShowRange={setShowRange}
            animate={animate}
            setAnimate={setAnimate}
            onReset={reset}
            onClear={clearPhones}
          />
        </aside>
      </main>

      <InfoSection />
      <Footer />
    </div>
  )
}
