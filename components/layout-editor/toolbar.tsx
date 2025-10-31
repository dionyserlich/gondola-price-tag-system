"use client"

import { Button } from "@/components/ui/button"
import { Type, ImageIcon, Square, BarChart3, Save, Download, Upload, Palette } from "lucide-react"
import type { ElementoLayout } from "@/types"

interface ToolbarProps {
  onAddElement: (tipo: ElementoLayout["tipo"]) => void
  onSave: () => void
  onExport: () => void
  onImport: () => void
  onChangeBackground: () => void
}

export function Toolbar({ onAddElement, onSave, onExport, onImport, onChangeBackground }: ToolbarProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h2 className="text-lg font-semibold">Editor de Layout</h2>
        </div>

        <div className="flex items-center space-x-4">
          {/* Ferramentas de inserção */}
          <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
            <span className="text-sm text-gray-600">Inserir:</span>
            <Button variant="outline" size="sm" onClick={() => onAddElement("texto")} title="Inserir Campo de Texto">
              <Type size={16} />
            </Button>
            <Button variant="outline" size="sm" onClick={() => onAddElement("imagem")} title="Inserir Imagem">
              <ImageIcon size={16} />
            </Button>
            <Button variant="outline" size="sm" onClick={() => onAddElement("forma")} title="Inserir Forma">
              <Square size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddElement("codigo-barras")}
              title="Inserir Código de Barras"
            >
              <BarChart3 size={16} />
            </Button>
          </div>

          {/* Ferramentas de layout */}
          <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
            <span className="text-sm text-gray-600">Layout:</span>
            <Button variant="outline" size="sm" onClick={onChangeBackground} title="Alterar Background">
              <Palette size={16} />
              Background
            </Button>
          </div>

          {/* Ações do layout */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={onImport}>
              <Upload size={16} />
              Importar
            </Button>
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download size={16} />
              Exportar
            </Button>
            <Button variant="primary" size="sm" onClick={onSave}>
              <Save size={16} />
              Salvar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
