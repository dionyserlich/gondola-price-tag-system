"use client"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Upload, FolderOpen, BookOpen } from "lucide-react"

export function InicioSection() {
  const recentBatches = [
    { id: 1, name: "Lote Chocolates - Janeiro", date: "15/01/2025", items: 25 },
    { id: 2, name: "Promoção Biscoitos", date: "10/01/2025", items: 18 },
    { id: 3, name: "Lote Bebidas", date: "08/01/2025", items: 32 },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">O que deseja fazer?</h1>
        <p className="text-gray-600">Escolha uma das opções abaixo para começar</p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
              <Plus className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Novo lote de etiquetas</h3>
              <p className="text-sm text-gray-600">Criar um novo lote de etiquetas para impressão</p>
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
              <Upload className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Importar lote de etiquetas</h3>
              <p className="text-sm text-gray-600">Importar um lote existente de arquivo</p>
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
              <FolderOpen className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Ver todos os lotes salvos</h3>
              <p className="text-sm text-gray-600">Visualizar e gerenciar lotes existentes</p>
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto">
              <BookOpen className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Aprender a utilizar</h3>
              <p className="text-sm text-gray-600">Tutorial e documentação do sistema</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Batches */}
      <div>
        <CardHeader>
          <CardTitle>Lotes de etiquetas Recentes:</CardTitle>
        </CardHeader>

        <div className="space-y-3">
          {recentBatches.map((batch) => (
            <Card key={batch.id} padding="sm" className="hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{batch.name}</h4>
                  <p className="text-sm text-gray-600">
                    {batch.items} itens • Criado em {batch.date}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Abrir
                </Button>
              </div>
            </Card>
          ))}

          {recentBatches.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>Nenhum lote recente encontrado</p>
              <p className="text-sm">Crie seu primeiro lote de etiquetas!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
