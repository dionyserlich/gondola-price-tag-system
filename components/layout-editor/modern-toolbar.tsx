"use client"

import { Button } from "@/components/ui/button"
import {
  Type,
  ImageIcon,
  Square,
  BarChart3,
  Save,
  Download,
  Upload,
  Palette,
  ZoomIn,
  ZoomOut,
  Copy,
  Trash2,
  Undo2,
  Redo2,
} from "lucide-react"
import type { ElementoLayout } from "@/types"

interface ModernToolbarProps {
  // Elementos
  onAddElement: (tipo: ElementoLayout["tipo"]) => void
  selectedCount: number
  onDuplicate: () => void
  onDelete: () => void

  // Layout
  onSave: () => void
  onExport: () => void
  onImport: () => void
  onChangeBackground: () => void

  // Visualização
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
  onZoomFit: () => void

  // Histórico
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
}

export function ModernToolbar({
  onAddElement,
  selectedCount,
  onDuplicate,
  onDelete,
  onSave,
  onExport,
  onImport,
  onChangeBackground,
  zoom,
  onZoomIn,
  onZoomOut,
  onZoomFit,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: ModernToolbarProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center justify-between">
        {/* Logo/Título */}
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-gray-800 hidden">Editor Visual</h2>
        </div>

        <div className="flex items-center space-x-6">
          {/* Histórico */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onUndo}
              disabled={!canUndo}
              title="Desfazer (Ctrl+Z)"
              className="h-8 w-8 p-0"
            >
              <Undo2 size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRedo}
              disabled={!canRedo}
              title="Refazer (Ctrl+Y)"
              className="h-8 w-8 p-0"
            >
              <Redo2 size={16} />
            </Button>
          </div>

          {/* Divisor */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Ferramentas de inserção */}
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-600 mr-2">Inserir:</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddElement("texto")}
              title="Texto (T)"
              className="h-8 w-8 p-0"
            >
              <Type size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddElement("imagem")}
              title="Imagem (I)"
              className="h-8 w-8 p-0"
            >
              <ImageIcon size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddElement("forma")}
              title="Forma (S)"
              className="h-8 w-8 p-0"
            >
              <Square size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddElement("codigo-barras")}
              title="Código de Barras (B)"
              className="h-8 w-8 p-0"
            >
              <BarChart3 size={16} />
            </Button>
          </div>

          {/* Divisor */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Ações de elementos */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onDuplicate}
              disabled={selectedCount === 0}
              title="Duplicar (Ctrl+D)"
              className="h-8 w-8 p-0"
            >
              <Copy size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              disabled={selectedCount === 0}
              title="Deletar (Del)"
              className="h-8 w-8 p-0"
            >
              <Trash2 size={16} />
            </Button>
          </div>

          {/* Divisor */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Visualização */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onZoomOut}
              disabled={zoom <= 0.25}
              title="Diminuir Zoom (-)"
              className="h-8 w-8 p-0"
            >
              <ZoomOut size={16} />
            </Button>
            <Button variant="ghost" size="sm" onClick={onZoomFit} title="Ajustar à Tela (0)" className="px-3 h-8">
              <span className="text-sm font-medium">{Math.round(zoom * 100)}%</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onZoomIn}
              disabled={zoom >= 3}
              title="Aumentar Zoom (+)"
              className="h-8 w-8 p-0"
            >
              <ZoomIn size={16} />
            </Button>
          </div>

          {/* Divisor */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Background */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onChangeBackground}
            title="Alterar Background"
            className="flex items-center space-x-2 px-3 h-8"
          >
            <Palette size={16} />
            <span className="text-sm">Background</span>
          </Button>

          {/* Divisor */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Ações do arquivo */}
          <div className="flex items-center space-x-2">
            
            <Button variant="ghost" size="sm" onClick={onExport} className="flex items-center space-x-2 px-3 h-8">
              <Download size={16} />
              <span className="text-sm">Exportar</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onSave}
              className="flex items-center space-x-2 px-4 h-8 bg-green-600 hover:bg-green-700"
              data-save-button
            >
              <Save size={16} />
              <span className="text-sm font-medium">Salvar</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
