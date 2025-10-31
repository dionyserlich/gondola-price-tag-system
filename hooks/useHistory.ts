"use client"

import { useState, useCallback } from "react"

export function useHistory<T>(initialState: T, maxSize = 50) {
  const [history, setHistory] = useState<T[]>([initialState])
  const [currentIndex, setCurrentIndex] = useState(0)

  const pushState = useCallback(
    (newState: T) => {
      setHistory((prev) => {
        // Remove estados futuros se estivermos no meio do histórico
        const newHistory = prev.slice(0, currentIndex + 1)

        // Adiciona o novo estado
        newHistory.push(newState)

        // Limita o tamanho do histórico
        if (newHistory.length > maxSize) {
          newHistory.shift()
          setCurrentIndex(newHistory.length - 1)
        } else {
          setCurrentIndex(newHistory.length - 1)
        }

        return newHistory
      })
    },
    [currentIndex, maxSize],
  )

  const undo = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }, [currentIndex])

  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }, [currentIndex, history.length])

  const canUndo = currentIndex > 0
  const canRedo = currentIndex < history.length - 1
  const currentState = history[currentIndex]

  return {
    state: currentState,
    pushState,
    undo,
    redo,
    canUndo,
    canRedo,
    historySize: history.length,
  }
}
