"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Copy } from "lucide-react"
import type { LayoutEtiqueta } from "@/types"

interface LayoutCardProps {
  layout: LayoutEtiqueta
  isPadrao?: boolean
  onEdit: (layout: LayoutEtiqueta) => void
  onDelete: (layoutId: string) => void
  onDuplicate: (layout: LayoutEtiqueta) => void
}

export function LayoutCard({ layout, isPadrao = false, onEdit, onDelete, onDuplicate }: LayoutCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Header do card */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{layout.nome}</h3>
              {isPadrao && <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">Padrão</span>}
            </div>
            {layout.descricao && <p className="text-sm text-gray-600 mb-2">{layout.descricao}</p>}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>
                {layout.dimensoes.largura}mm × {layout.dimensoes.altura}mm
              </span>
              <span>{layout.elementos.length} elementos</span>
              <span>Criado em {formatDate(layout.criadoEm)}</span>
            </div>
          </div>
        </div>

        {/* Preview do layout */}
        <div className="mb-4 bg-gray-50 rounded-lg p-4 flex justify-center">
          <div
            className="bg-yellow-200 border border-gray-300 relative"
            style={{
              width: `${Math.min(layout.dimensoes.largura * 2, 200)}px`,
              height: `${Math.min(layout.dimensoes.altura * 2, 120)}px`,
            }}
          >
            {/* Simulação visual dos elementos */}
            {layout.elementos.slice(0, 5).map((elemento, index) => (
              <div
                key={elemento.id}
                className="absolute bg-gray-400 opacity-60 rounded-sm"
                style={{
                  left: `${(elemento.posicao.x / layout.dimensoes.largura) * 100}%`,
                  top: `${(elemento.posicao.y / layout.dimensoes.altura) * 100}%`,
                  width: `${(elemento.dimensoes.largura / layout.dimensoes.largura) * 100}%`,
                  height: `${(elemento.dimensoes.altura / layout.dimensoes.altura) * 100}%`,
                }}
              />
            ))}
            {layout.elementos.length > 5 && (
              <div className="absolute bottom-1 right-1 text-xs text-gray-600 bg-white px-1 rounded">
                +{layout.elementos.length - 5}
              </div>
            )}
          </div>
        </div>

        {/* Ações */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="primary" size="sm" onClick={() => onEdit(layout)}>
              <Edit size={14} />
              Editar
            </Button>
            <Button variant="outline" size="sm" onClick={() => onDuplicate(layout)}>
              <Copy size={14} />
              Duplicar
            </Button>
          </div>
          {!isPadrao && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(layout.id)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 size={14} />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
