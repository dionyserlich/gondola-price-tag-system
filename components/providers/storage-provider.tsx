"use client"

import type React from "react"

import { useEffect } from "react"
import { LocalStorageManager } from "@/lib/storage"

export function StorageProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Inicializar dados padrão na primeira execução
    LocalStorageManager.inicializarDadosPadrao()
  }, [])

  return <>{children}</>
}
