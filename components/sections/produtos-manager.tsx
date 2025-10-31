"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useProdutos, useCategorias, useUnidadesMedida } from "@/hooks/useStorage"
import { Plus, Search, Filter, Download, Upload } from "lucide-react"
import type { Produto } from "@/types"
import { ProdutoTableRow } from "@/components/produtos/produto-table-row"

interface ProdutosManagerProps {
  onCreateNew: () => void
  onEditProduct: (product: Produto) => void
}

export function ProdutosManager({ onCreateNew, onEditProduct }: ProdutosManagerProps) {
  const { produtos, loading, removerProduto } = useProdutos()
  const { categorias } = useCategorias()
  const { unidadesMedida } = useUnidadesMedida()

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // Filtrar produtos
  const produtosFiltrados = produtos.filter((produto) => {
    const matchesSearch =
      produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.ean.includes(searchTerm)

    const matchesCategory = !selectedCategory || produto.categoriaId === selectedCategory

    return matchesSearch && matchesCategory && produto.ativo
  })

  // Paginação
  const totalPages = Math.ceil(produtosFiltrados.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const produtosPaginados = produtosFiltrados.slice(startIndex, startIndex + itemsPerPage)

  // Reset página quando filtros mudam
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory])

  const handleDeleteProduct = async (productId: string) => {
    if (confirm("Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.")) {
      const success = removerProduto(productId)
      if (!success) {
        alert("Erro ao excluir produto. Tente novamente.")
      }
    }
  }

  const handleExportProducts = () => {
    const dataStr = JSON.stringify(produtos, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `produtos-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleImportProducts = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedProducts = JSON.parse(e.target?.result as string)
          // TODO: Implementar importação de produtos
          console.log("Produtos para importar:", importedProducts)
          alert("Funcionalidade de importação será implementada em breve!")
        } catch (error) {
          alert("Erro ao importar produtos. Verifique se o arquivo é válido.")
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Carregando produtos...</h2>
          <p className="text-gray-600">Aguarde um momento</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Produtos</h1>
          <p className="text-gray-600">Gerencie seu catálogo de produtos</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleImportProducts}>
            <Upload size={16} />
            Importar
          </Button>
          <Button variant="outline" onClick={handleExportProducts}>
            <Download size={16} />
            Exportar
          </Button>
          <Button variant="primary" onClick={onCreateNew}>
            <Plus size={16} />
            Cadastrar Produto
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex-1 max-w-md">
            <Input
              icon={<Search size={16} />}
              placeholder="Pesquise um produto"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Button
            variant={showFilters ? "primary" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter size={16} />
          </Button>
        </div>
      </div>

      {showFilters && (
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Todas as categorias</option>
                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("")
                }}
                className="w-full"
              >
                Limpar Filtros
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-blue-600">{produtos.length}</div>
          <div className="text-sm text-gray-600">Total de Produtos</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-green-600">{produtos.filter((p) => p.ativo).length}</div>
          <div className="text-sm text-gray-600">Produtos Ativos</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {produtos.filter((p) => p.precoPromocional && p.precoPromocional > 0).length}
          </div>
          <div className="text-sm text-gray-600">Em Promoção</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-purple-600">{categorias.length}</div>
          <div className="text-sm text-gray-600">Categorias</div>
        </Card>
      </div>

      {/* Lista de produtos */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {produtosFiltrados.length > 0
              ? `${produtosFiltrados.length} produto${produtosFiltrados.length !== 1 ? "s" : ""} encontrado${
                  produtosFiltrados.length !== 1 ? "s" : ""
                }`
              : "Nenhum produto encontrado"}
          </h2>

          {totalPages > 1 && (
            <div className="text-sm text-gray-600">
              Página {currentPage} de {totalPages}
            </div>
          )}
        </div>

        {produtosPaginados.length > 0 ? (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="w-12 px-4 py-3 text-left">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </th>
                    <th className="w-16 px-4 py-3 text-left text-sm font-medium text-gray-700">IMG</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">SKU/Ref</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">EAN</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nome Produto</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Categoria</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Preço</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ativo/Inativo</th>
                    <th className="w-12 px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {produtosPaginados.map((produto) => {
                    const categoria = categorias.find((c) => c.id === produto.categoriaId)
                    const unidadeMedida = unidadesMedida.find((u) => u.id === produto.unidadeMedidaId)

                    const isInPromotion = produto.precoPromocional && produto.precoPromocional > 0
                    const isPromotionActive =
                      isInPromotion &&
                      produto.dataInicioPromocao &&
                      produto.dataFimPromocao &&
                      new Date() >= new Date(produto.dataInicioPromocao) &&
                      new Date() <= new Date(produto.dataFimPromocao)

                    return (
                      <ProdutoTableRow
                        key={produto.id}
                        produto={produto}
                        categoria={categoria}
                        unidadeMedida={unidadeMedida}
                        isPromotionActive={isPromotionActive}
                        onEdit={() => onEditProduct(produto)}
                        onDelete={() => handleDeleteProduct(produto.id)}
                      />
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        ) : (
          <div className="text-center py-12">
            <div className="max-w-sm mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || selectedCategory
                  ? "Tente ajustar os filtros ou criar um novo produto"
                  : "Comece criando seu primeiro produto"}
              </p>
              <Button variant="primary" onClick={onCreateNew}>
                <Plus size={16} />
                Cadastrar Primeiro Produto
              </Button>
            </div>
          </div>
        )}

        {/* Paginação */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Anterior
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={page === currentPage ? "primary" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="w-10"
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Próxima
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
