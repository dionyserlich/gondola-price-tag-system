"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import type { LayoutEtiqueta } from "@/types"

interface CreateLayoutModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (layout: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm">) => void
}

const tamanhosPreDefinidos = [
  { nome: "Pequena (6x6cm)", largura: 60, altura: 60 },
  { nome: "Média (10x6cm)", largura: 100, altura: 60 },
  { nome: "Grande (10x3.5cm)", largura: 100, altura: 35 },
  { nome: "Personalizado", largura: 0, altura: 0 },
]

export function CreateLayoutModal({ isOpen, onClose, onCreate }: CreateLayoutModalProps) {
  const [nome, setNome] = useState("")
  const [descricao, setDescricao] = useState("")
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState(0)
  const [larguraCustom, setLarguraCustom] = useState(100)
  const [alturaCustom, setAlturaCustom] = useState(60)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!nome.trim()) {
      alert("Por favor, digite um nome para o layout")
      return
    }

    const tamanho = tamanhosPreDefinidos[tamanhoSelecionado]
    const dimensoes =
      tamanho.nome === "Personalizado"
        ? { largura: larguraCustom, altura: alturaCustom }
        : { largura: tamanho.largura, altura: tamanho.altura }

    const novoLayout: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm"> = {
      nome: nome.trim(),
      descricao: descricao.trim() || undefined,
      dimensoes,
      elementos: [],
      css: "",
      html: "",
      ativo: true,
    }

    onCreate(novoLayout)

    // Limpar formulário
    setNome("")
    setDescricao("")
    setTamanhoSelecionado(0)
    setLarguraCustom(100)
    setAlturaCustom(60)

    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Criar Novo Layout</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X size={16} />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome do Layout"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Etiqueta Promocional"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descrição (opcional)</label>
              <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Descreva o uso deste layout..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tamanho da Etiqueta</label>
              <div className="space-y-2">
                {tamanhosPreDefinidos.map((tamanho, index) => (
                  <label key={index} className="flex items-center">
                    <input
                      type="radio"
                      name="tamanho"
                      value={index}
                      checked={tamanhoSelecionado === index}
                      onChange={(e) => setTamanhoSelecionado(Number(e.target.value))}
                      className="mr-2"
                    />
                    <span className="text-sm">
                      {tamanho.nome}
                      {tamanho.largura > 0 && (
                        <span className="text-gray-500 ml-1">
                          ({tamanho.largura}mm × {tamanho.altura}mm)
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {tamanhoSelecionado === 3 && (
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Largura (mm)"
                  type="number"
                  value={larguraCustom}
                  onChange={(e) => setLarguraCustom(Number(e.target.value))}
                  min="10"
                  max="300"
                />
                <Input
                  label="Altura (mm)"
                  type="number"
                  value={alturaCustom}
                  onChange={(e) => setAlturaCustom(Number(e.target.value))}
                  min="10"
                  max="300"
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button type="submit" variant="primary">
                Criar Layout
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
