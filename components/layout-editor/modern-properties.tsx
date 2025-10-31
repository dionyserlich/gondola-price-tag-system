"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Palette, Upload } from "lucide-react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface ModernPropertiesProps {
  selectedElements: ElementoLayout[]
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

export function ModernProperties({
  selectedElements,
  layout,
  onElementUpdate,
  onLayoutUpdate,
  onChangeBackground,
}: ModernPropertiesProps) {
  const [layoutNome, setLayoutNome] = useState(layout.nome)
  const [layoutDescricao, setLayoutDescricao] = useState(layout.descricao || "")

  const selectedElement = selectedElements.length === 1 ? selectedElements[0] : null
  const multipleSelected = selectedElements.length > 1

  // Atualizar propriedade de um elemento
  const updateProperty = (property: string, value: any) => {
    if (selectedElement) {
      onElementUpdate(selectedElement.id, {
        propriedades: {
          ...selectedElement.propriedades,
          [property]: value,
        },
      })
    }
  }

  // Atualizar propriedade de múltiplos elementos
  const updateMultipleProperty = (property: string, value: any) => {
    selectedElements.forEach((element) => {
      onElementUpdate(element.id, {
        propriedades: {
          ...element.propriedades,
          [property]: value,
        },
      })
    })
  }

  // Atualizar posição
  const updatePosition = (axis: "x" | "y", value: number) => {
    if (selectedElement) {
      onElementUpdate(selectedElement.id, {
        posicao: {
          ...selectedElement.posicao,
          [axis]: value,
        },
      })
    }
  }

  // Atualizar dimensões
  const updateDimension = (dimension: "largura" | "altura", value: number) => {
    if (selectedElement) {
      onElementUpdate(selectedElement.id, {
        dimensoes: {
          ...selectedElement.dimensoes,
          [dimension]: Math.max(1, value),
        },
      })
    }
  }

  // Upload de imagem
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !selectedElement) return

    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas arquivos de imagem.")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("A imagem deve ter no máximo 5MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      updateProperty("src", result)
    }
    reader.readAsDataURL(file)
  }

  // Se nenhum elemento selecionado, mostrar propriedades do layout
  if (selectedElements.length === 0) {
    const handleLayoutSave = () => {
      onLayoutUpdate({
        nome: layoutNome,
        descricao: layoutDescricao || undefined,
      })
    }

    const bg = layout.background ?? { type: "color", value: "#FFFFFF" }

    return (
      <div className="w-80 h-full bg-white border-l border-gray-200">
        <Card className="h-full rounded-none border-0">
          <CardHeader className="border-b border-gray-200">
            <CardTitle className="text-lg">Propriedades do Layout</CardTitle>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Informações básicas */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Informações</h4>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nome do Layout</label>
                <Input
                  value={layoutNome}
                  onChange={(e) => setLayoutNome(e.target.value)}
                  placeholder="Nome do layout..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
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
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Dimensões</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Largura (mm)</label>
                  <Input
                    type="number"
                    value={layout.dimensoes.largura}
                    onChange={(e) =>
                      onLayoutUpdate({
                        dimensoes: {
                          ...layout.dimensoes,
                          largura: Number(e.target.value),
                        },
                      })
                    }
                    min="10"
                    max="300"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Altura (mm)</label>
                  <Input
                    type="number"
                    value={layout.dimensoes.altura}
                    onChange={(e) =>
                      onLayoutUpdate({
                        dimensoes: {
                          ...layout.dimensoes,
                          altura: Number(e.target.value),
                        },
                      })
                    }
                    min="10"
                    max="300"
                  />
                </div>
              </div>
            </div>

            {/* Background */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Background</h4>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {bg.type === "color" ? (
                    <>
                      <div className="w-8 h-8 rounded border border-gray-300" style={{ backgroundColor: bg.value }} />
                      <div>
                        <div className="text-sm font-medium">Cor Sólida</div>
                        <div className="text-xs text-gray-500">{bg.value}</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 rounded border border-gray-300 overflow-hidden">
                        <img
                          src={bg.value || "/placeholder.svg"}
                          alt="Background"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Imagem</div>
                        <div className="text-xs text-gray-500">Personalizada</div>
                      </div>
                    </>
                  )}
                </div>
                <Button variant="outline" size="sm" onClick={onChangeBackground}>
                  <Palette size={14} className="mr-1" />
                  Alterar
                </Button>
              </div>
            </div>

            {/* Estatísticas */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Estatísticas</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-blue-600">{layout.elementos.length}</div>
                  <div className="text-xs text-gray-600">Elementos</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <div className="text-xl font-bold text-green-600">
                    {((layout.dimensoes.largura * layout.dimensoes.altura) / 100).toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-600">cm²</div>
                </div>
              </div>
            </div>

            <Button variant="default" className="w-full" onClick={handleLayoutSave} disabled={!layoutNome.trim()}>
              Aplicar Alterações
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Múltiplos elementos selecionados
  if (multipleSelected) {
    return (
      <div className="w-80 h-full bg-white border-l border-gray-200">
        <Card className="h-full rounded-none border-0">
          <CardHeader className="border-b border-gray-200">
            <CardTitle className="text-lg">Múltiplos Elementos ({selectedElements.length})</CardTitle>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Alinhamento comum */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Alinhamento</h4>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateMultipleProperty("alinhamento", "left")}
                  className="flex-1"
                >
                  <AlignLeft size={16} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateMultipleProperty("alinhamento", "center")}
                  className="flex-1"
                >
                  <AlignCenter size={16} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateMultipleProperty("alinhamento", "right")}
                  className="flex-1"
                >
                  <AlignRight size={16} />
                </Button>
              </div>
            </div>

            {/* Cor comum */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Cor do Texto</h4>
              <div className="flex space-x-2">
                <input
                  type="color"
                  onChange={(e) => updateMultipleProperty("cor", e.target.value)}
                  className="w-12 h-8 border border-gray-300 rounded"
                />
                <Input
                  placeholder="#000000"
                  onChange={(e) => updateMultipleProperty("cor", e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Elemento único selecionado
  if (!selectedElement) return null

  return (
    <div className="w-80 h-full bg-white border-l border-gray-200">
      <Card className="h-full rounded-none border-0">
        <CardHeader className="border-b border-gray-200">
          <CardTitle className="text-lg capitalize">{selectedElement.tipo}</CardTitle>
        </CardHeader>

        <CardContent className="p-6 space-y-6 overflow-y-auto">
          {/* Conteúdo - apenas para texto */}
          {selectedElement.tipo === "texto" && (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Conteúdo</h4>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Tipo de Conteúdo</label>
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
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Texto</label>
                  <Input
                    value={selectedElement.propriedades.conteudo || ""}
                    onChange={(e) => updateProperty("conteudo", e.target.value)}
                    placeholder="Digite o texto..."
                  />
                </div>
              )}
            </div>
          )}

          {/* Upload de imagem */}
          {selectedElement.tipo === "imagem" && (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Imagem</h4>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload size={24} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">Clique para selecionar</p>
                  <p className="text-xs text-gray-500">PNG, JPG até 5MB</p>
                </label>
              </div>

              {selectedElement.propriedades.src && (
                <div className="mt-4">
                  <img
                    src={selectedElement.propriedades.src || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full h-32 object-contain border border-gray-200 rounded"
                  />
                </div>
              )}
            </div>
          )}

          {/* Posição */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Posição</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">X (mm)</label>
                <Input
                  type="number"
                  value={selectedElement.posicao.x}
                  onChange={(e) => updatePosition("x", Number(e.target.value))}
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Y (mm)</label>
                <Input
                  type="number"
                  value={selectedElement.posicao.y}
                  onChange={(e) => updatePosition("y", Number(e.target.value))}
                  step="0.1"
                />
              </div>
            </div>
          </div>

          {/* Dimensões */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Dimensões</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Largura (mm)</label>
                <Input
                  type="number"
                  value={selectedElement.dimensoes.largura}
                  onChange={(e) => updateDimension("largura", Number(e.target.value))}
                  min="1"
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Altura (mm)</label>
                <Input
                  type="number"
                  value={selectedElement.dimensoes.altura}
                  onChange={(e) => updateDimension("altura", Number(e.target.value))}
                  min="1"
                  step="0.1"
                />
              </div>
            </div>
          </div>

          {/* Tipografia - apenas para texto */}
          {selectedElement.tipo === "texto" && (
            <>
              {/* Alinhamento */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Alinhamento</h4>
                <div className="flex space-x-2">
                  <Button
                    variant={selectedElement.propriedades.alinhamento === "left" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateProperty("alinhamento", "left")}
                    className="flex-1"
                  >
                    <AlignLeft size={16} />
                  </Button>
                  <Button
                    variant={selectedElement.propriedades.alinhamento === "center" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateProperty("alinhamento", "center")}
                    className="flex-1"
                  >
                    <AlignCenter size={16} />
                  </Button>
                  <Button
                    variant={selectedElement.propriedades.alinhamento === "right" ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateProperty("alinhamento", "right")}
                    className="flex-1"
                  >
                    <AlignRight size={16} />
                  </Button>
                </div>
              </div>

              {/* Fonte */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Tipografia</h4>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Fonte</label>
                  <select
                    value={selectedElement.propriedades.fonte || "Arial"}
                    onChange={(e) => updateProperty("fonte", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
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
                    <label className="block text-sm text-gray-600 mb-2">Tamanho</label>
                    <Input
                      type="number"
                      value={selectedElement.propriedades.tamanhoFonte || 12}
                      onChange={(e) => updateProperty("tamanhoFonte", Number(e.target.value))}
                      min="6"
                      max="72"
                    />
                  </div>
                  <div className="flex items-end space-x-2">
                    <Button
                      variant={selectedElement.propriedades.negrito ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateProperty("negrito", !selectedElement.propriedades.negrito)}
                      className="flex-1"
                    >
                      <Bold size={16} />
                    </Button>
                    <Button
                      variant={selectedElement.propriedades.italico ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateProperty("italico", !selectedElement.propriedades.italico)}
                      className="flex-1"
                    >
                      <Italic size={16} />
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Cor do Texto</label>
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
                      placeholder="#000000"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Preenchimento */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Preenchimento</h4>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Cor de Fundo</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  value={selectedElement.propriedades.corFundo || "#ffffff"}
                  onChange={(e) => updateProperty("corFundo", e.target.value)}
                  className="w-12 h-8 border border-gray-300 rounded"
                />
                <Input
                  value={selectedElement.propriedades.corFundo || ""}
                  onChange={(e) => updateProperty("corFundo", e.target.value)}
                  placeholder="Transparente"
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
