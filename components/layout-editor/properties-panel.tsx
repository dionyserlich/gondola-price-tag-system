"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { AlignLeft, AlignCenter, AlignRight, Palette } from "lucide-react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface PropertiesPanelProps {
  selectedElement: ElementoLayout | null
  layout: LayoutEtiqueta
  onElementUpdate: (elementId: string, updates: Partial<ElementoLayout>) => void
  onLayoutUpdate: (updates: Partial<LayoutEtiqueta>) => void
  onChangeBackground: () => void
}

const camposDisponiveis = [
  { value: "produto.nome", label: "Nome do Produto" },
  { value: "produto.preco", label: "Preço" },
  { value: "produto.precoPromocional", label: "Preço Promocional" },
  { value: "produto.sku", label: "SKU/Referência" },
  { value: "produto.ean", label: "EAN" },
  { value: "produto.categoria", label: "Categoria" },
  { value: "produto.quantidade", label: "Quantidade" },
  { value: "produto.dataValidade", label: "Data de Validade" },
  { value: "unidadeMedida.nome", label: "Unidade (Nome)" },
  { value: "unidadeMedida.abreviacao", label: "Unidade (Abreviação)" },
  { value: "unidadeMedida.plural", label: "Unidade (Plural)" },
]

export function PropertiesPanel({
  selectedElement,
  layout,
  onElementUpdate,
  onLayoutUpdate,
  onChangeBackground,
}: PropertiesPanelProps) {
  const [layoutNome, setLayoutNome] = useState(layout.nome)
  const [layoutDescricao, setLayoutDescricao] = useState(layout.descricao || "")
  const [layoutLargura, setLayoutLargura] = useState(layout.dimensoes.largura)
  const [layoutAltura, setLayoutAltura] = useState(layout.dimensoes.altura)

  // Se nenhum elemento estiver selecionado, mostrar propriedades do layout
  if (!selectedElement) {
    const handleLayoutSave = () => {
      onLayoutUpdate({
        nome: layoutNome,
        descricao: layoutDescricao || undefined,
        dimensoes: {
          largura: layoutLargura,
          altura: layoutAltura,
        },
      })
    }

    const safeBackground = layout.background ?? { type: "color", value: "#FFFFFF" }

    return (
      <div className="w-80 h-full flex flex-col">
        <Card className="h-full flex flex-col">
          <CardHeader className="flex-shrink-0">
            <CardTitle>Propriedades do Layout</CardTitle>
          </CardHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Informações básicas */}
            <div className="space-y-3">
              <h4 className="font-medium">Informações Básicas</h4>

              <Input
                label="Nome do Layout"
                value={layoutNome}
                onChange={(e) => setLayoutNome(e.target.value)}
                placeholder="Nome do layout..."
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea
                  value={layoutDescricao}
                  onChange={(e) => setLayoutDescricao(e.target.value)}
                  placeholder="Descrição do layout..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none text-sm"
                  rows={3}
                />
              </div>
            </div>

            {/* Dimensões */}
            <div className="space-y-3">
              <h4 className="font-medium">Dimensões da Etiqueta</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Largura:</label>
                  <Input
                    type="number"
                    value={layoutLargura}
                    onChange={(e) => setLayoutLargura(Number(e.target.value))}
                    className="text-sm"
                    min="10"
                    max="300"
                  />
                  <span className="text-xs text-gray-500">mm</span>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Altura:</label>
                  <Input
                    type="number"
                    value={layoutAltura}
                    onChange={(e) => setLayoutAltura(Number(e.target.value))}
                    className="text-sm"
                    min="10"
                    max="300"
                  />
                  <span className="text-xs text-gray-500">mm</span>
                </div>
              </div>

              <div className="text-xs text-gray-500 bg-yellow-50 p-2 rounded">
                <strong>Atenção:</strong> Alterar as dimensões pode afetar o posicionamento dos elementos existentes.
              </div>
            </div>

            {/* Background */}
            <div className="space-y-3">
              <h4 className="font-medium">Background</h4>

              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {safeBackground.type === "color" ? (
                    <>
                      <div
                        className="w-8 h-8 rounded border border-gray-300"
                        style={{ backgroundColor: safeBackground.value }}
                      />
                      <div>
                        <div className="text-sm font-medium">Cor Sólida</div>
                        <div className="text-xs text-gray-500">{safeBackground.value}</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden">
                        <img
                          src={safeBackground.value || "/placeholder.svg"}
                          alt="Background"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Imagem</div>
                        <div className="text-xs text-gray-500">Imagem personalizada</div>
                      </div>
                    </>
                  )}
                </div>
                <Button variant="outline" size="sm" onClick={onChangeBackground}>
                  <Palette size={14} />
                  Alterar
                </Button>
              </div>
            </div>

            {/* Estatísticas */}
            <div className="space-y-3">
              <h4 className="font-medium">Estatísticas</h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{layout.elementos.length}</div>
                  <div className="text-xs text-gray-600">Elementos</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-lg font-bold text-green-600">
                    {((layoutLargura * layoutAltura) / 100).toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-600">cm²</div>
                </div>
              </div>
            </div>

            {/* Botão salvar alterações */}
            <div className="pt-4 border-t border-gray-200">
              <Button variant="primary" className="w-full" onClick={handleLayoutSave} disabled={!layoutNome.trim()}>
                Aplicar Alterações
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  // Propriedades do elemento selecionado (código existente)
  const updateProperty = (property: string, value: any) => {
    onElementUpdate(selectedElement.id, {
      propriedades: {
        ...selectedElement.propriedades,
        [property]: value,
      },
    })
  }

  const updatePosition = (axis: "x" | "y", value: number) => {
    onElementUpdate(selectedElement.id, {
      posicao: {
        ...selectedElement.posicao,
        [axis]: value,
      },
    })
  }

  const updateDimension = (dimension: "largura" | "altura", value: number) => {
    onElementUpdate(selectedElement.id, {
      dimensoes: {
        ...selectedElement.dimensoes,
        [dimension]: value,
      },
    })
  }

  return (
    <div className="w-80 h-full flex flex-col">
      <Card className="h-full flex flex-col">
        <CardHeader className="flex-shrink-0">
          <CardTitle>Propriedades do Elemento</CardTitle>
        </CardHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Tipo do elemento */}
          <div>
            <label className="block text-sm font-medium mb-2">Tipo: {selectedElement.tipo}</label>
          </div>

          {/* Conteúdo - apenas para texto */}
          {selectedElement.tipo === "texto" && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">Conteúdo:</label>
                <select
                  value={selectedElement.propriedades.campoData || "texto-personalizado"}
                  onChange={(e) => {
                    if (e.target.value === "texto-personalizado") {
                      updateProperty("campoData", "")
                    } else {
                      updateProperty("campoData", e.target.value)
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="texto-personalizado">Texto Personalizado</option>
                  {camposDisponiveis.map((campo) => (
                    <option key={campo.value} value={campo.value}>
                      {campo.label}
                    </option>
                  ))}
                </select>
              </div>

              {!selectedElement.propriedades.campoData && (
                <Input
                  label="Texto Personalizado"
                  value={selectedElement.propriedades.conteudo || ""}
                  onChange={(e) => updateProperty("conteudo", e.target.value)}
                  placeholder="Digite o texto..."
                />
              )}
            </div>
          )}

          {/* Posição */}
          <div className="space-y-3">
            <h4 className="font-medium">Posição</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">X:</label>
                <Input
                  type="number"
                  value={selectedElement.posicao.x}
                  onChange={(e) => updatePosition("x", Number(e.target.value))}
                  className="text-sm"
                />
                <span className="text-xs text-gray-500">mm</span>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Y:</label>
                <Input
                  type="number"
                  value={selectedElement.posicao.y}
                  onChange={(e) => updatePosition("y", Number(e.target.value))}
                  className="text-sm"
                />
                <span className="text-xs text-gray-500">mm</span>
              </div>
            </div>
          </div>

          {/* Dimensões */}
          <div className="space-y-3">
            <h4 className="font-medium">Dimensões</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">L:</label>
                <Input
                  type="number"
                  value={selectedElement.dimensoes.largura}
                  onChange={(e) => updateDimension("largura", Number(e.target.value))}
                  className="text-sm"
                />
                <span className="text-xs text-gray-500">mm</span>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">A:</label>
                <Input
                  type="number"
                  value={selectedElement.dimensoes.altura}
                  onChange={(e) => updateDimension("altura", Number(e.target.value))}
                  className="text-sm"
                />
                <span className="text-xs text-gray-500">mm</span>
              </div>
            </div>
          </div>

          {/* Alinhamento - apenas para texto */}
          {selectedElement.tipo === "texto" && (
            <div className="space-y-3">
              <h4 className="font-medium">Alinhamento</h4>
              <div className="flex space-x-2">
                <Button
                  variant={selectedElement.propriedades.alinhamento === "left" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => updateProperty("alinhamento", "left")}
                >
                  <AlignLeft size={16} />
                </Button>
                <Button
                  variant={selectedElement.propriedades.alinhamento === "center" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => updateProperty("alinhamento", "center")}
                >
                  <AlignCenter size={16} />
                </Button>
                <Button
                  variant={selectedElement.propriedades.alinhamento === "right" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => updateProperty("alinhamento", "right")}
                >
                  <AlignRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {/* Tipografia - apenas para texto */}
          {selectedElement.tipo === "texto" && (
            <div className="space-y-3">
              <h4 className="font-medium">Tipografia</h4>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Fonte</label>
                <select
                  value={selectedElement.propriedades.fonte || "Arial"}
                  onChange={(e) => updateProperty("fonte", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Open Sans">Open Sans</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Peso</label>
                  <select
                    value={selectedElement.propriedades.negrito ? "bold" : "normal"}
                    onChange={(e) => updateProperty("negrito", e.target.value === "bold")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="normal">Normal</option>
                    <option value="bold">Negrito</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Tamanho</label>
                  <Input
                    type="number"
                    value={selectedElement.propriedades.tamanhoFonte || 12}
                    onChange={(e) => updateProperty("tamanhoFonte", Number(e.target.value))}
                    className="text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Cor</label>
                <div className="flex space-x-2">
                  <input
                    type="color"
                    value={selectedElement.propriedades.cor || "#000000"}
                    onChange={(e) => updateProperty("cor", e.target.value)}
                    className="w-12 h-8 border border-gray-300 rounded"
                  />
                  <Input
                    value={selectedElement.propriedades.cor || "#000000"}
                    onChange={(e) => updateProperty("cor", e.target.value)}
                    className="text-sm"
                    placeholder="#000000"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Cor de fundo */}
          <div className="space-y-3">
            <h4 className="font-medium">Preenchimento</h4>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Cor de Fundo</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  value={selectedElement.propriedades.corFundo || "#transparent"}
                  onChange={(e) => updateProperty("corFundo", e.target.value)}
                  className="w-12 h-8 border border-gray-300 rounded"
                />
                <Input
                  value={selectedElement.propriedades.corFundo || ""}
                  onChange={(e) => updateProperty("corFundo", e.target.value)}
                  className="text-sm"
                  placeholder="Transparente"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
