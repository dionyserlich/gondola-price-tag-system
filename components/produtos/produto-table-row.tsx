"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, MoreHorizontal, Tag } from "lucide-react"
import type { Produto, Categoria, UnidadeMedida } from "@/types"

interface ProdutoTableRowProps {
  produto: Produto
  categoria?: Categoria
  unidadeMedida?: UnidadeMedida
  isPromotionActive: boolean
  onEdit: () => void
  onDelete: () => void
}

export function ProdutoTableRow({
  produto,
  categoria,
  unidadeMedida,
  isPromotionActive,
  onEdit,
  onDelete,
}: ProdutoTableRowProps) {
  const [showActions, setShowActions] = useState(false)
  const [isActive, setIsActive] = useState(produto.ativo)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const handleToggleActive = () => {
    setIsActive(!isActive)
    // TODO: Implementar atualização do status ativo/inativo
    console.log(`Produto ${produto.nome} ${!isActive ? "ativado" : "desativado"}`)
  }

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      {/* Checkbox */}
      <td className="px-4 py-4">
        <input type="checkbox" className="rounded border-gray-300" />
      </td>

      {/* Imagem */}
      <td className="px-4 py-4">
        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
          {produto.imagem ? (
            <img src={produto.imagem || "/placeholder.svg"} alt={produto.nome} className="w-full h-full object-cover" />
          ) : (
            <Tag size={16} className="text-gray-400" />
          )}
        </div>
      </td>

      {/* SKU */}
      <td className="px-4 py-4">
        <span className="text-sm font-medium text-gray-900">{produto.sku}</span>
      </td>

      {/* EAN */}
      <td className="px-4 py-4">
        <span className="text-sm text-gray-600 font-mono">{produto.ean}</span>
      </td>

      {/* Nome e Descrição */}
      <td className="px-4 py-4">
        <div className="max-w-xs">
          <div className="font-medium text-gray-900 truncate">{produto.nome}</div>
          <div className="text-sm text-gray-500 truncate">
            {produto.descricao || `${produto.quantidade} ${unidadeMedida?.plural || "unidades"}`}
          </div>
        </div>
      </td>

      {/* Categoria */}
      <td className="px-4 py-4">
        {categoria && (
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoria.cor || "#6b7280" }} />
            <span className="text-sm text-gray-700">{categoria.nome}</span>
          </div>
        )}
      </td>

      {/* Preço */}
      <td className="px-4 py-4">
        <div className="text-right">
          {produto.precoPromocional && produto.precoPromocional > 0 ? (
            <div>
              <div className="text-sm text-gray-500 line-through">{formatPrice(produto.preco)}</div>
              <div className="text-sm font-semibold text-green-600">{formatPrice(produto.precoPromocional)}</div>
            </div>
          ) : (
            <div className="text-sm font-semibold text-gray-900">{formatPrice(produto.preco)}</div>
          )}
        </div>
      </td>

      {/* Toggle Ativo/Inativo */}
      <td className="px-4 py-4">
        <button
          onClick={handleToggleActive}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            isActive ? "bg-blue-600" : "bg-gray-200"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isActive ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </td>

      {/* Menu de Ações */}
      <td className="px-4 py-4">
        <div className="relative">
          <Button variant="ghost" size="sm" onClick={() => setShowActions(!showActions)} className="w-8 h-8 p-0">
            <MoreHorizontal size={16} />
          </Button>

          {showActions && (
            <>
              {/* Overlay para fechar o menu */}
              <div className="fixed inset-0 z-10" onClick={() => setShowActions(false)} />

              {/* Menu dropdown */}
              <div className="absolute right-0 top-8 z-20 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                <button
                  onClick={() => {
                    onEdit()
                    setShowActions(false)
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit size={14} />
                  Editar Produto
                </button>
                <button
                  onClick={() => {
                    onDelete()
                    setShowActions(false)
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 size={14} />
                  Excluir Produto
                </button>
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  )
}
