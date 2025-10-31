"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useProdutos, useCategorias, useUnidadesMedida } from "@/hooks/useStorage"
import { ArrowLeft, Upload, X } from "lucide-react"
import type { Produto } from "@/types"

interface ProdutoFormProps {
  product?: Produto | null
  onBack: () => void
}

export function ProdutoForm({ product, onBack }: ProdutoFormProps) {
  const { adicionarProduto, atualizarProduto } = useProdutos()
  const { categorias } = useCategorias()
  const { unidadesMedida } = useUnidadesMedida()

  const [formData, setFormData] = useState({
    nome: "",
    sku: "",
    ean: "",
    preco: "",
    precoPromocional: "",
    dataInicioPromocao: "",
    dataFimPromocao: "",
    quantidade: "",
    unidadeMedidaId: "",
    dataValidade: "",
    categoriaId: "",
    descricao: "",
    observacoes: "",
    imagem: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Carregar dados do produto para edição
  useEffect(() => {
    if (product) {
      setFormData({
        nome: product.nome,
        sku: product.sku,
        ean: product.ean,
        preco: product.preco.toString(),
        precoPromocional: product.precoPromocional?.toString() || "",
        dataInicioPromocao: product.dataInicioPromocao || "",
        dataFimPromocao: product.dataFimPromocao || "",
        quantidade: product.quantidade.toString(),
        unidadeMedidaId: product.unidadeMedidaId,
        dataValidade: product.dataValidade || "",
        categoriaId: product.categoriaId,
        descricao: product.descricao || "",
        observacoes: product.observacoes || "",
        imagem: product.imagem || "",
      })
    }
  }, [product])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Limpar erro do campo quando usuário começar a digitar
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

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
      handleInputChange("imagem", result)
    }
    reader.readAsDataURL(file)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nome.trim()) newErrors.nome = "Nome é obrigatório"
    if (!formData.sku.trim()) newErrors.sku = "SKU é obrigatório"
    if (!formData.ean.trim()) newErrors.ean = "EAN é obrigatório"
    if (!formData.preco || Number(formData.preco) <= 0) newErrors.preco = "Preço deve ser maior que zero"
    if (!formData.quantidade || Number(formData.quantidade) <= 0)
      newErrors.quantidade = "Quantidade deve ser maior que zero"
    if (!formData.unidadeMedidaId) newErrors.unidadeMedidaId = "Unidade de medida é obrigatória"
    if (!formData.categoriaId) newErrors.categoriaId = "Categoria é obrigatória"

    // Validar EAN (deve ter 13 dígitos)
    if (formData.ean && !/^\d{13}$/.test(formData.ean)) {
      newErrors.ean = "EAN deve ter exatamente 13 dígitos"
    }

    // Validar datas de promoção
    if (formData.precoPromocional && Number(formData.precoPromocional) > 0) {
      if (!formData.dataInicioPromocao) newErrors.dataInicioPromocao = "Data de início é obrigatória para promoção"
      if (!formData.dataFimPromocao) newErrors.dataFimPromocao = "Data de fim é obrigatória para promoção"

      if (formData.dataInicioPromocao && formData.dataFimPromocao) {
        if (new Date(formData.dataInicioPromocao) >= new Date(formData.dataFimPromocao)) {
          newErrors.dataFimPromocao = "Data de fim deve ser posterior à data de início"
        }
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const productData = {
        nome: formData.nome.trim(),
        sku: formData.sku.trim(),
        ean: formData.ean.trim(),
        preco: Number(formData.preco),
        precoPromocional: formData.precoPromocional ? Number(formData.precoPromocional) : undefined,
        dataInicioPromocao: formData.dataInicioPromocao || undefined,
        dataFimPromocao: formData.dataFimPromocao || undefined,
        quantidade: Number(formData.quantidade),
        unidadeMedidaId: formData.unidadeMedidaId,
        dataValidade: formData.dataValidade || undefined,
        categoriaId: formData.categoriaId,
        descricao: formData.descricao.trim() || undefined,
        observacoes: formData.observacoes.trim() || undefined,
        imagem: formData.imagem || undefined,
        ativo: true,
      }

      if (product) {
        // Editar produto existente
        atualizarProduto(product.id, productData)
      } else {
        // Criar novo produto
        adicionarProduto(productData)
      }

      onBack()
    } catch (error) {
      console.error("Erro ao salvar produto:", error)
      alert("Erro ao salvar produto. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft size={16} />
          Voltar
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product ? "Editar Produto" : "Cadastrar Produto"}</h1>
          <p className="text-gray-600">
            {product ? "Atualize as informações do produto" : "Preencha os dados do novo produto"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Informações Básicas */}
        <Card>
          <CardHeader>
            <CardTitle>Informações Básicas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome do Produto *"
                value={formData.nome}
                onChange={(e) => handleInputChange("nome", e.target.value)}
                error={errors.nome}
                placeholder="Ex: Chocolate ao Leite Premium"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Categoria *</label>
                <select
                  value={formData.categoriaId}
                  onChange={(e) => handleInputChange("categoriaId", e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg ${
                    errors.categoriaId ? "border-red-300" : "border-gray-300"
                  }`}
                >
                  <option value="">Selecione uma categoria</option>
                  {categorias.map((categoria) => (
                    <option key={categoria.id} value={categoria.id}>
                      {categoria.nome}
                    </option>
                  ))}
                </select>
                {errors.categoriaId && <p className="text-sm text-red-600 mt-1">{errors.categoriaId}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
              <textarea
                value={formData.descricao}
                onChange={(e) => handleInputChange("descricao", e.target.value)}
                placeholder="Descrição detalhada do produto..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Códigos e Identificação */}
        <Card>
          <CardHeader>
            <CardTitle>Códigos e Identificação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="SKU/Código do Produto *"
                value={formData.sku}
                onChange={(e) => handleInputChange("sku", e.target.value)}
                error={errors.sku}
                placeholder="Ex: CHOC001"
              />

              <Input
                label="EAN/Código de Barras *"
                value={formData.ean}
                onChange={(e) => handleInputChange("ean", e.target.value)}
                error={errors.ean}
                placeholder="Ex: 7891000315507"
                maxLength={13}
              />
            </div>
          </CardContent>
        </Card>

        {/* Preços */}
        <Card>
          <CardHeader>
            <CardTitle>Preços</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Preço *"
                type="number"
                step="0.01"
                min="0"
                value={formData.preco}
                onChange={(e) => handleInputChange("preco", e.target.value)}
                error={errors.preco}
                placeholder="0,00"
              />

              <Input
                label="Preço Promocional"
                type="number"
                step="0.01"
                min="0"
                value={formData.precoPromocional}
                onChange={(e) => handleInputChange("precoPromocional", e.target.value)}
                error={errors.precoPromocional}
                placeholder="0,00"
              />
            </div>

            {formData.precoPromocional && Number(formData.precoPromocional) > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Data de Início da Promoção *"
                  type="date"
                  value={formData.dataInicioPromocao}
                  onChange={(e) => handleInputChange("dataInicioPromocao", e.target.value)}
                  error={errors.dataInicioPromocao}
                />

                <Input
                  label="Data de Fim da Promoção *"
                  type="date"
                  value={formData.dataFimPromocao}
                  onChange={(e) => handleInputChange("dataFimPromocao", e.target.value)}
                  error={errors.dataFimPromocao}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Estoque e Medidas */}
        <Card>
          <CardHeader>
            <CardTitle>Estoque e Medidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Quantidade *"
                type="number"
                min="0"
                value={formData.quantidade}
                onChange={(e) => handleInputChange("quantidade", e.target.value)}
                error={errors.quantidade}
                placeholder="0"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unidade de Medida *</label>
                <select
                  value={formData.unidadeMedidaId}
                  onChange={(e) => handleInputChange("unidadeMedidaId", e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg ${
                    errors.unidadeMedidaId ? "border-red-300" : "border-gray-300"
                  }`}
                >
                  <option value="">Selecione uma unidade</option>
                  {unidadesMedida.map((unidade) => (
                    <option key={unidade.id} value={unidade.id}>
                      {unidade.nome} ({unidade.abreviacao})
                    </option>
                  ))}
                </select>
                {errors.unidadeMedidaId && <p className="text-sm text-red-600 mt-1">{errors.unidadeMedidaId}</p>}
              </div>
            </div>

            <Input
              label="Data de Validade"
              type="date"
              value={formData.dataValidade}
              onChange={(e) => handleInputChange("dataValidade", e.target.value)}
              error={errors.dataValidade}
            />
          </CardContent>
        </Card>

        {/* Imagem do Produto */}
        <Card>
          <CardHeader>
            <CardTitle>Imagem do Produto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
              {formData.imagem ? (
                <div className="relative">
                  <img
                    src={formData.imagem || "/placeholder.svg"}
                    alt="Preview do produto"
                    className="w-32 h-32 object-cover rounded-lg mx-auto"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleInputChange("imagem", "")}
                    className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <X size={12} />
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="product-image"
                  />
                  <label htmlFor="product-image" className="cursor-pointer">
                    <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-1">Clique para selecionar uma imagem</p>
                    <p className="text-xs text-gray-500">PNG, JPG até 5MB</p>
                  </label>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Observações */}
        <Card>
          <CardHeader>
            <CardTitle>Observações</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Observações Adicionais</label>
              <textarea
                value={formData.observacoes}
                onChange={(e) => handleInputChange("observacoes", e.target.value)}
                placeholder="Informações adicionais sobre o produto..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Botões de Ação */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : product ? "Atualizar Produto" : "Cadastrar Produto"}
          </Button>
        </div>
      </form>
    </div>
  )
}
