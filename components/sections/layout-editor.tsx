"use client"

import { useState, useEffect } from "react"
import { Canvas } from "@/components/layout-editor/canvas"
import { PropertiesPanel } from "@/components/layout-editor/properties-panel"
import { Toolbar } from "@/components/layout-editor/toolbar"
import { BackgroundModal } from "@/components/layout-editor/background-modal"
import { Button } from "@/components/ui/button"
import { LocalStorageManager } from "@/lib/storage"
import { ArrowLeft } from "lucide-react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface LayoutEditorSectionProps {
  layout?: LayoutEtiqueta
  onBack?: () => void
}

export function LayoutEditorSection({ layout: initialLayout, onBack }: LayoutEditorSectionProps) {
  const [currentLayout, setCurrentLayout] = useState<LayoutEtiqueta | null>(initialLayout || null)
  const [selectedElement, setSelectedElement] = useState<ElementoLayout | null>(null)
  const [showBackgroundModal, setShowBackgroundModal] = useState(false)

  useEffect(() => {
    if (initialLayout) {
      setCurrentLayout(initialLayout)
    }
  }, [initialLayout])

  const generateElementId = () => `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  const handleAddElement = (tipo: ElementoLayout["tipo"]) => {
    if (!currentLayout) return

    const newElement: ElementoLayout = {
      id: generateElementId(),
      tipo,
      posicao: { x: 10, y: 10 },
      dimensoes: { largura: 30, altura: 10 },
      propriedades: {
        conteudo: tipo === "texto" ? "Novo texto" : undefined,
        fonte: "Arial",
        tamanhoFonte: 12,
        cor: "#000000",
        alinhamento: "left",
        src: tipo === "imagem" ? "/placeholder.svg?height=50&width=50" : undefined,
        tipoForma: tipo === "forma" ? "retangulo" : undefined,
        corFundo: tipo === "forma" ? "#cccccc" : undefined,
      },
    }

    const updatedLayout = {
      ...currentLayout,
      elementos: [...currentLayout.elementos, newElement],
    }

    setCurrentLayout(updatedLayout)
    setSelectedElement(newElement)
  }

  const handleElementUpdate = (elementId: string, updates: Partial<ElementoLayout>) => {
    if (!currentLayout) return

    const updatedElements = currentLayout.elementos.map((element) =>
      element.id === elementId ? { ...element, ...updates } : element,
    )

    const updatedLayout = {
      ...currentLayout,
      elementos: updatedElements,
    }

    setCurrentLayout(updatedLayout)

    // Atualizar elemento selecionado se for o mesmo
    if (selectedElement?.id === elementId) {
      setSelectedElement({ ...selectedElement, ...updates })
    }
  }

  const handleLayoutUpdate = (updates: Partial<LayoutEtiqueta>) => {
    if (!currentLayout) return

    const updatedLayout = {
      ...currentLayout,
      ...updates,
    }

    setCurrentLayout(updatedLayout)

    // Se as dimensões mudaram, verificar se elementos estão fora dos limites
    if (updates.dimensoes) {
      const { largura, altura } = updates.dimensoes
      const elementosAjustados = updatedLayout.elementos.map((elemento) => {
        const novoX = Math.min(elemento.posicao.x, largura - elemento.dimensoes.largura)
        const novoY = Math.min(elemento.posicao.y, altura - elemento.dimensoes.altura)

        return {
          ...elemento,
          posicao: {
            x: Math.max(0, novoX),
            y: Math.max(0, novoY),
          },
        }
      })

      setCurrentLayout({
        ...updatedLayout,
        elementos: elementosAjustados,
      })
    }
  }

  const handleBackgroundChange = (background: { type: "color" | "image"; value: string }) => {
    if (!currentLayout) return

    const updatedLayout = {
      ...currentLayout,
      background,
    }

    setCurrentLayout(updatedLayout)
  }

  const handleSave = () => {
    if (!currentLayout) return

    LocalStorageManager.updateLayout(currentLayout.id, currentLayout)
    alert("Layout salvo com sucesso!")
  }

  const handleExport = () => {
    if (!currentLayout) return

    const dataStr = JSON.stringify(currentLayout, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `layout-${currentLayout.nome.toLowerCase().replace(/\s+/g, "-")}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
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
          // Garantir que o layout importado tenha background
          if (!importedLayout.background) {
            importedLayout.background = { type: "color", value: "#FFFFFF" }
          }
          setCurrentLayout(importedLayout)
          setSelectedElement(null)
        } catch (error) {
          alert("Erro ao importar layout. Verifique se o arquivo é válido.")
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  if (!currentLayout) {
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
    <div className="h-full flex flex-col">
      {/* Header com botão voltar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex-shrink-0">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft size={16} />
              Voltar
            </Button>
          )}
          <div>
            <h1 className="text-lg font-semibold">{currentLayout.nome}</h1>
            {currentLayout.descricao && <p className="text-sm text-gray-600">{currentLayout.descricao}</p>}
          </div>
        </div>
      </div>

      <div className="flex-shrink-0">
        <Toolbar
          onAddElement={handleAddElement}
          onSave={handleSave}
          onExport={handleExport}
          onImport={handleImport}
          onChangeBackground={() => setShowBackgroundModal(true)}
        />
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Área principal do canvas */}
        <div className="flex-1 p-8 bg-gray-50 overflow-auto">
          <div className="flex justify-center">
            <Canvas
              layout={currentLayout}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
              onElementUpdate={handleElementUpdate}
            />
          </div>
        </div>

        {/* Painel de propriedades */}
        <div className="border-l border-gray-200 bg-white flex-shrink-0">
          <PropertiesPanel
            selectedElement={selectedElement}
            layout={currentLayout}
            onElementUpdate={handleElementUpdate}
            onLayoutUpdate={handleLayoutUpdate}
            onChangeBackground={() => setShowBackgroundModal(true)}
          />
        </div>
      </div>

      {/* Modal de background */}
      <BackgroundModal
        isOpen={showBackgroundModal}
        onClose={() => setShowBackgroundModal(false)}
        currentBackground={currentLayout.background}
        onBackgroundChange={handleBackgroundChange}
      />
    </div>
  )
}
