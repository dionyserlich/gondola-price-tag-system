"use client"

import { useState } from "react"
import { LayoutsManager } from "./layouts-manager"
import { LayoutEditorModern } from "./layout-editor-modern"
import { CreateLayoutModal } from "@/components/layout-manager/create-layout-modal"
import { LocalStorageManager } from "@/lib/storage"
import type { LayoutEtiqueta } from "@/types"

export function LayoutsSection() {
  const [currentView, setCurrentView] = useState<"manager" | "editor">("manager")
  const [currentLayout, setCurrentLayout] = useState<LayoutEtiqueta | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleEditLayout = (layout: LayoutEtiqueta) => {
    setCurrentLayout(layout)
    setCurrentView("editor")
  }

  const handleCreateNew = () => {
    setShowCreateModal(true)
  }

  const handleCreateLayout = (layoutData: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm">) => {
    const novoLayout = LocalStorageManager.saveLayout(layoutData)
    setCurrentLayout(novoLayout)
    setCurrentView("editor")
  }

  const handleBackToManager = () => {
    setCurrentLayout(null)
    setCurrentView("manager")
  }

  if (currentView === "editor" && currentLayout) {
    return <LayoutEditorModern layout={currentLayout} onBack={handleBackToManager} />
  }

  return (
    <>
      <LayoutsManager onEditLayout={handleEditLayout} onCreateNew={handleCreateNew} />

      <CreateLayoutModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateLayout}
      />
    </>
  )
}
