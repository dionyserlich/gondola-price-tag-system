"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Tag, Calendar } from "lucide-react"
import type { Produto, Categoria, UnidadeMedida } from "@/types"

interface ProdutoCardProps {
  produto: Produto
  categoria?: Categoria
  unidadeMedida?: UnidadeMedida
  onEdit: () => void
  onDelete: () => void
}

export function ProdutoCard({ produto, categoria, unidadeMedida, onEdit, onDelete }: ProdutoCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  const isInPromotion = produto.precoPromocional && produto.precoPromocional > 0
  const isPromotionActive =
    isInPromotion &&
    produto.dataInicioPromocao &&
    produto.dataFimPromocao &&
    new Date() >= new Date(produto.dataInicioPromocao) &&
    new Date() <= new Date(produto.dataFimPromocao)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="p-4">
        {/* Imagem do produto */}
        <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
          {produto.imagem ? (
            <img src={produto.imagem || "/placeholder.svg"} alt={produto.nome} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <Tag size={32} />
            </div>
          )}
        </div>

        {/* Informações do produto */}
        <div className="space-y-3">
          {/* Nome e categoria */}
          <div>
            <h3 className="font-semibold text-gray-900 line-clamp-2">{produto.nome}</h3>
            {categoria && (
              <div className="flex items-center gap-2 mt-1">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoria.cor || "#6b7280" }} />
                <span className="text-sm text-gray-600">{categoria.nome}</span>
              </div>
            )}
          </div>

          {/* SKU e EAN */}
          <div className="text-sm text-gray-600">
            <div>SKU: {produto.sku}</div>
            <div>EAN: {produto.ean}</div>
          </div>

          {/* Preços */}
          <div>
            {isPromotionActive ? (
              <div>
                <div className="text-sm text-gray-500 line-through">{formatPrice(produto.preco)}</div>
                <div className="text-lg font-bold text-green-600">{formatPrice(produto.precoPromocional!)}</div>
                <div className="text-xs text-green-600 flex items-center gap-1">
                  <Calendar size={12} />
                  Até {formatDate(produto.dataFimPromocao!)}
                </div>
              </div>
            ) : (
              <div className="text-lg font-bold text-gray-900">{formatPrice(produto.preco)}</div>
            )}
          </div>

          {/* Quantidade e unidade */}
          <div className="text-sm text-gray-600">
            {produto.quantidade} {unidadeMedida?.plural || "unidades"}
          </div>

          {/* Data de validade */}
          {produto.dataValidade && (
            <div className="text-sm text-gray-600 flex items-center gap-1">
              <Calendar size={12} />
              Validade: {formatDate(produto.dataValidade)}
            </div>
          )}

          {/* Ações */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <Button variant="outline" size="sm" onClick={onEdit} className="flex-1 mr-2 bg-transparent">
              <Edit size={14} />
              Editar
            </Button>
            <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-600 hover:text-red-700">
              <Trash2 size={14} />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
