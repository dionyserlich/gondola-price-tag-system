"use client"

import { useState, useEffect, useCallback } from "react"
import { ModernCanvas } from "@/components/layout-editor/modern-canvas"
import { ModernProperties } from "@/components/layout-editor/modern-properties"
import { ModernToolbar } from "@/components/layout-editor/modern-toolbar"
import { BackgroundModal } from "@/components/layout-editor/background-modal"
import { Button } from "@/components/ui/button"
import { LocalStorageManager } from "@/lib/storage"
import { useHistory } from "@/hooks/useHistory"
import { ArrowLeft } from "lucide-react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface LayoutEditorModernProps {
  layout?: LayoutEtiqueta
  onBack?: () => void
}

export function LayoutEditorModern({ layout: initialLayout, onBack }: LayoutEditorModernProps) {
  const [selectedElements, setSelectedElements] = useState<ElementoLayout[]>([])
  const [showBackgroundModal, setShowBackgroundModal] = useState(false)
  const [zoom, setZoom] = useState(1)

  // Sistema de histórico
  const history = useHistory<LayoutEtiqueta | null>(initialLayout || null, 50)

  // Efeito para inicializar o layout
  useEffect(() => {
    if (initialLayout) {
      history.pushState(initialLayout)
    }
  }, [initialLayout])

  const generateElementId = () => `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  // Função para lidar com mudanças no layout
  const handleLayoutChange = useCallback(
    (newLayout: LayoutEtiqueta) => {
      history.pushState(newLayout)
    },
    [history],
  )

  // Adicionar elemento
  const handleAddElement = useCallback(
    (tipo: ElementoLayout["tipo"]) => {
      if (!history.state) return

      const newElement: ElementoLayout = {
        id: generateElementId(),
        tipo,
        posicao: { x: 10, y: 10 },
        dimensoes: { largura: tipo === "texto" ? 40 : 30, altura: tipo === "texto" ? 8 : 20 },
        propriedades: {
          conteudo: tipo === "texto" ? "Novo texto" : undefined,
          fonte: "Arial",
          tamanhoFonte: 12,
          cor: "#000000",
          alinhamento: "left",
          src: tipo === "imagem" ? "/placeholder.svg?height=50&width=50" : undefined,
          tipoForma: tipo === "forma" ? "retangulo" : undefined,
          corFundo: tipo === "forma" ? "#e5e7eb" : undefined,
        },
      }

      const updatedLayout = {
        ...history.state,
        elementos: [...history.state.elementos, newElement],
      }

      handleLayoutChange(updatedLayout)
      setSelectedElements([newElement])
    },
    [history.state, handleLayoutChange],
  )

  // Atualizar elemento
  const handleElementUpdate = useCallback(
    (elementId: string, updates: Partial<ElementoLayout>) => {
      if (!history.state) return

      const updatedElements = history.state.elementos.map((element) =>
        element.id === elementId ? { ...element, ...updates } : element,
      )

      const updatedLayout = {
        ...history.state,
        elementos: updatedElements,
      }

      handleLayoutChange(updatedLayout)

      // Atualizar elementos selecionados
      setSelectedElements((prev) => prev.map((el) => (el.id === elementId ? { ...el, ...updates } : el)))
    },
    [history.state, handleLayoutChange],
  )

  // Atualizar layout
  const handleLayoutUpdate = useCallback(
    (updates: Partial<LayoutEtiqueta>) => {
      if (!history.state) return

      const updatedLayout = {
        ...history.state,
        ...updates,
      }

      handleLayoutChange(updatedLayout)
    },
    [history.state, handleLayoutChange],
  )

  // Deletar elementos
  const handleElementsDelete = useCallback(
    (elementIds: string[]) => {
      if (!history.state) return

      const updatedElements = history.state.elementos.filter((el) => !elementIds.includes(el.id))

      const updatedLayout = {
        ...history.state,
        elementos: updatedElements,
      }

      handleLayoutChange(updatedLayout)
      setSelectedElements([])
    },
    [history.state, handleLayoutChange],
  )

  // Duplicar elementos
  const handleDuplicate = useCallback(() => {
    if (!history.state || selectedElements.length === 0) return

    const duplicatedElements = selectedElements.map((element) => ({
      ...element,
      id: generateElementId(),
      posicao: {
        x: element.posicao.x + 5,
        y: element.posicao.y + 5,
      },
    }))

    const updatedLayout = {
      ...history.state,
      elementos: [...history.state.elementos, ...duplicatedElements],
    }

    handleLayoutChange(updatedLayout)
    setSelectedElements(duplicatedElements)
  }, [history.state, selectedElements, handleLayoutChange])

  // Alterar background
  const handleBackgroundChange = useCallback(
    (background: { type: "color" | "image"; value: string }) => {
      if (!history.state) return

      const updatedLayout = {
        ...history.state,
        background,
      }

      handleLayoutChange(updatedLayout)
    },
    [history.state, handleLayoutChange],
  )

  // Controles de zoom
  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.25, 3))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 0.25, 0.25))
  }, [])

  const handleZoomFit = useCallback(() => {
    setZoom(1)
  }, [])

  // Salvar com feedback visual
  const handleSave = useCallback(() => {
    if (!history.state) return

    try {
      LocalStorageManager.updateLayout(history.state.id, history.state)

      // Feedback visual melhorado
      const button = document.querySelector("[data-save-button]") as HTMLButtonElement
      if (button) {
        const originalText = button.textContent
        button.textContent = "✓ Salvo!"
        button.style.backgroundColor = "#10b981"

        setTimeout(() => {
          button.textContent = originalText
          button.style.backgroundColor = ""
        }, 2000)
      }

      console.log("Layout salvo com sucesso!")
    } catch (error) {
      console.error("Erro ao salvar:", error)
      alert("Erro ao salvar o layout. Tente novamente.")
    }
  }, [history.state])

  // Exportar
  const handleExport = useCallback(() => {
    if (!history.state) return

    const dataStr = JSON.stringify(history.state, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `layout-${history.state.nome.toLowerCase().replace(/\s+/g, "-")}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [history.state])

  // Importar
  const handleImport = useCallback(() => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedLayout = JSON.parse(e.target?.result as string)
          if (!importedLayout.background) {
            importedLayout.background = { type: "color", value: "#FFFFFF" }
          }
          handleLayoutChange(importedLayout)
          setSelectedElements([])
        } catch (error) {
          alert("Erro ao importar layout. Verifique se o arquivo é válido.")
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }, [handleLayoutChange])

  // Atalhos de teclado melhorados
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Verificar se o foco está em um elemento de input
      const activeElement = document.activeElement
      const isInputFocused =
        activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement instanceof HTMLSelectElement ||
        activeElement?.getAttribute("contenteditable") === "true"

      // Se estiver digitando em um input, só permitir alguns atalhos específicos
      if (isInputFocused) {
        // Apenas atalhos com Ctrl/Cmd são permitidos quando digitando
        if (e.ctrlKey || e.metaKey) {
          // Ctrl/Cmd + Z - Undo
          if (e.key === "z" && !e.shiftKey) {
            e.preventDefault()
            history.undo()
            return
          }

          // Ctrl/Cmd + Y ou Ctrl/Cmd + Shift + Z - Redo
          if (e.key === "y" || (e.shiftKey && e.key === "z")) {
            e.preventDefault()
            history.redo()
            return
          }

          // Ctrl/Cmd + S - Salvar
          if (e.key === "s") {
            e.preventDefault()
            handleSave()
            return
          }

          // Ctrl/Cmd + D - Duplicar
          if (e.key === "d") {
            e.preventDefault()
            handleDuplicate()
            return
          }
        }

        // Para outros atalhos, retornar sem fazer nada
        return
      }

      // Atalhos que funcionam apenas quando NÃO estiver digitando

      // Delete/Backspace - Deletar elementos selecionados
      if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedElements.length > 0) {
          e.preventDefault()
          handleElementsDelete(selectedElements.map((el) => el.id))
        }
        return
      }

      // Escape - Desselecionar
      if (e.key === "Escape") {
        e.preventDefault()
        setSelectedElements([])
        return
      }

      // Ctrl/Cmd + Z - Undo
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault()
        history.undo()
        return
      }

      // Ctrl/Cmd + Y ou Ctrl/Cmd + Shift + Z - Redo
      if (((e.ctrlKey || e.metaKey) && e.key === "y") || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "z")) {
        e.preventDefault()
        history.redo()
        return
      }

      // Ctrl/Cmd + S - Salvar
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault()
        handleSave()
        return
      }

      // Ctrl/Cmd + D - Duplicar
      if ((e.ctrlKey || e.metaKey) && e.key === "d") {
        e.preventDefault()
        handleDuplicate()
        return
      }

      // T - Adicionar texto
      if (e.key === "t" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        handleAddElement("texto")
        return
      }

      // I - Adicionar imagem
      if (e.key === "i" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        handleAddElement("imagem")
        return
      }

      // S - Adicionar forma
      if (e.key === "s" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        handleAddElement("forma")
        return
      }

      // B - Adicionar código de barras
      if (e.key === "b" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        handleAddElement("codigo-barras")
        return
      }

      // + ou = - Zoom In
      if (e.key === "+" || e.key === "=") {
        e.preventDefault()
        handleZoomIn()
        return
      }

      // - - Zoom Out
      if (e.key === "-") {
        e.preventDefault()
        handleZoomOut()
        return
      }

      // 0 - Zoom Fit
      if (e.key === "0") {
        e.preventDefault()
        handleZoomFit()
        return
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [
    history,
    handleSave,
    handleDuplicate,
    handleAddElement,
    handleZoomIn,
    handleZoomOut,
    handleZoomFit,
    selectedElements,
    handleElementsDelete,
  ])

  if (!history.state) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Carregando editor...</h2>
          <p className="text-gray-600">Preparando área de trabalho</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Voltar
            </Button>
          )}
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{history.state.nome}</h1>
            {history.state.descricao && <p className="text-sm text-gray-600">{history.state.descricao}</p>}
          </div>
          <div className="ml-auto flex items-center gap-4 text-sm text-gray-500">
            <span>Elementos: {history.state.elementos.length}</span>
            <span>Histórico: {history.historySize}</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex-shrink-0">
        <ModernToolbar
          onAddElement={handleAddElement}
          selectedCount={selectedElements.length}
          onDuplicate={handleDuplicate}
          onDelete={() => handleElementsDelete(selectedElements.map((el) => el.id))}
          onSave={handleSave}
          onExport={handleExport}
          onImport={handleImport}
          onChangeBackground={() => setShowBackgroundModal(true)}
          zoom={zoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onZoomFit={handleZoomFit}
          canUndo={history.canUndo}
          canRedo={history.canRedo}
          onUndo={history.undo}
          onRedo={history.redo}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0">
        {/* Canvas Area */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="flex justify-center">
            <ModernCanvas
              layout={history.state}
              selectedElements={selectedElements}
              onElementSelect={setSelectedElements}
              onElementUpdate={handleElementUpdate}
              onElementsDelete={handleElementsDelete}
              zoom={zoom}
            />
          </div>
        </div>

        {/* Properties Panel */}
        <ModernProperties
          selectedElements={selectedElements}
          layout={history.state}
          onElementUpdate={handleElementUpdate}
          onLayoutUpdate={handleLayoutUpdate}
          onChangeBackground={() => setShowBackgroundModal(true)}
        />
      </div>

      {/* Background Modal */}
      <BackgroundModal
        isOpen={showBackgroundModal}
        onClose={() => setShowBackgroundModal(false)}
        currentBackground={history.state.background}
        onBackgroundChange={handleBackgroundChange}
      />
    </div>
  )
}
