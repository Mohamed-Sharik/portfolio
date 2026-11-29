import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook to control automated cycling through architecture systems and their nodes.
 * Supports pause on hover, manual node selection, and tab switching.
 *
 * @param {Array} architectures - List of architecture configurations
 * @param {number} stepIntervalMs - Time in ms before stepping to next node
 */
export function useArchCycle(architectures, stepIntervalMs = 2200) {
  const [archIndex, setArchIndex] = useState(0)
  const [activeNodeIndex, setActiveNodeIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef(null)

  const activeArch = architectures[archIndex] || architectures[0]

  useEffect(() => {
    if (isPaused || !activeArch?.nodes?.length) return

    intervalRef.current = setInterval(() => {
      setActiveNodeIndex(prev => {
        if (prev < activeArch.nodes.length - 1) return prev + 1
        setArchIndex(a => (a + 1) % architectures.length)
        return 0
      })
    }, stepIntervalMs)

    return () => clearInterval(intervalRef.current)
  }, [isPaused, activeArch?.nodes?.length, architectures.length, stepIntervalMs])

  const selectArch = (index) => {
    setArchIndex(index)
    setActiveNodeIndex(0)
  }

  const togglePause = () => setIsPaused(prev => !prev)

  return {
    archIndex,
    setArchIndex: selectArch,
    activeNodeIndex,
    setActiveNodeIndex,
    isPaused,
    setIsPaused,
    togglePause,
    activeArch,
  }
}
