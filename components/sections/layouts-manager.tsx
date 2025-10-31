"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LayoutCard } from "@/components/layout-manager/layout-card"
import { LocalStorageManager } from "@/lib/storage"
import { popularDadosFicticios, criarLayoutsPadrao, isLayoutPadrao } from "@/lib/mock-data"
import { Plus, Upload, Search } from "lucide-react"
import type { LayoutEtiqueta } from "@/types"

interface LayoutsManagerProps {
  onEditLayout: (layout: LayoutEtiqueta) => void
  onCreateNew: () => void
}

export function LayoutsManager({ onEditLayout, onCreateNew }: LayoutsManagerProps) {
  const [layouts, setLayouts] = useState<LayoutEtiqueta[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carregarLayouts()
  }, [])

  const carregarLayouts = () => {
    setLoading(true)

    // Inicializar dados se necessário
    popularDadosFicticios()
    criarLayoutsPadrao()

    const layoutsCarregados = LocalStorageManager.getLayouts()
    setLayouts(layoutsCarregados)
    setLoading(false)
  }

  const handleDeleteLayout = (layoutId: string) => {
    const layout = layouts.find((l) => l.id === layoutId)

    if (layout && isLayoutPadrao(layout)) {
      alert("Não é possível excluir layouts padrão do sistema.")
      return
    }

    if (confirm("Tem certeza que deseja excluir este layout? Esta ação não pode ser desfeita.")) {
      const layoutsAtualizados = layouts.filter((layout) => layout.id !== layoutId)
      setLayouts(layoutsAtualizados)

      // Atualizar localStorage
      localStorage.setItem("gondola_layouts", JSON.stringify(layoutsAtualizados))
    }
  }

  const handleDuplicateLayout = (layout: LayoutEtiqueta) => {
    const novoLayout = LocalStorageManager.saveLayout({
      ...layout,
      nome: `${layout.nome} (Cópia)`,
      descricao: `Cópia de ${layout.nome}`,
      // Remover marcação de padrão na cópia
      thumbnail: undefined,
    })

    setLayouts((prev) => [...prev, novoLayout])
  }

  const handleImportLayout = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const layoutImportado = JSON.parse(e.target?.result as string)

          // Validar estrutura básica
          if (!layoutImportado.nome || !layoutImportado.dimensoes || !layoutImportado.elementos) {
            alert("Arquivo de layout inválido. Verifique a estrutura do arquivo.")
            return
          }

          const novoLayout = LocalStorageManager.saveLayout({
            ...layoutImportado,
            nome: `${layoutImportado.nome} (Importado)`,
            // Remover marcação de padrão no layout importado
            thumbnail: undefined,
          })

          setLayouts((prev) => [...prev, novoLayout])
          alert("Layout importado com sucesso!")
        } catch (error) {
          alert("Erro ao importar layout. Verifique se o arquivo é válido.")
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const layoutsFiltrados = layouts.filter(
    (layout) =>
      layout.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (layout.descricao && layout.descricao.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const layoutsPadrao = layoutsFiltrados.filter((layout) => isLayoutPadrao(layout))
  const layoutsPersonalizados = layoutsFiltrados.filter((layout) => !isLayoutPadrao(layout))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Carregando layouts...</h2>
          <p className="text-gray-600">Inicializando layouts padrão</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Layouts de Etiquetas</h1>
          <p className="text-gray-600">Gerencie seus templates de etiquetas</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleImportLayout}>
            <Upload size={16} />
            Importar Layout
          </Button>
          <Button variant="primary" onClick={onCreateNew}>
            <Plus size={16} />
            Criar Novo Layout
          </Button>
        </div>
      </div>

      {/* Barra de pesquisa */}
      <div className="max-w-md">
        <Input
          icon={<Search size={16} />}
          placeholder="Pesquisar layouts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Layouts Padrão */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Layouts Padrão</h2>
          <span className="text-sm text-gray-500">{layoutsPadrao.length} layouts</span>
        </div>

        {layoutsPadrao.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {layoutsPadrao.map((layout) => (
              <LayoutCard
                key={layout.id}
                layout={layout}
                isPadrao={true}
                onEdit={onEditLayout}
                onDelete={handleDeleteLayout}
                onDuplicate={handleDuplicateLayout}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>Nenhum layout padrão encontrado</p>
          </div>
        )}
      </div>

      {/* Layouts Personalizados */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Meus Layouts</h2>
          <span className="text-sm text-gray-500">{layoutsPersonalizados.length} layouts</span>
        </div>

        {layoutsPersonalizados.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {layoutsPersonalizados.map((layout) => (
              <LayoutCard
                key={layout.id}
                layout={layout}
                isPadrao={false}
                onEdit={onEditLayout}
                onDelete={handleDeleteLayout}
                onDuplicate={handleDuplicateLayout}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <div className="max-w-sm mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum layout personalizado</h3>
              <p className="text-gray-600 mb-4">
                Crie seu primeiro layout personalizado ou duplique um dos layouts padrão
              </p>
              <Button variant="primary" onClick={onCreateNew}>
                <Plus size={16} />
                Criar Primeiro Layout
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Estatísticas */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-medium text-gray-900 mb-3">Estatísticas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{layouts.length}</div>
            <div className="text-sm text-gray-600">Total de Layouts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{layoutsPadrao.length}</div>
            <div className="text-sm text-gray-600">Layouts Padrão</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{layoutsPersonalizados.length}</div>
            <div className="text-sm text-gray-600">Personalizados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {layouts.reduce((acc, layout) => acc + layout.elementos.length, 0)}
            </div>
            <div className="text-sm text-gray-600">Total de Elementos</div>
          </div>
        </div>
      </div>
    </div>
  )
}
