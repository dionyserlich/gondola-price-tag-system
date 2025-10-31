"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { X, Upload, Palette } from "lucide-react"

interface BackgroundModalProps {
  isOpen: boolean
  onClose: () => void
  currentBackground?: {
    type: "color" | "image"
    value: string
  }
  onBackgroundChange: (background: { type: "color" | "image"; value: string }) => void
}

const coresPredefinidas = [
  "#FFFFFF", // Branco
  "#FFEB3B", // Amarelo (padrão atual)
  "#FFF3E0", // Bege claro
  "#E3F2FD", // Azul claro
  "#F3E5F5", // Rosa claro
  "#E8F5E8", // Verde claro
  "#FFF8E1", // Amarelo claro
  "#FFEBEE", // Vermelho claro
  "#F5F5F5", // Cinza claro
  "#E0F2F1", // Verde água
  "#FCE4EC", // Rosa bebê
  "#F1F8E9", // Verde lima claro
]

export function BackgroundModal({ isOpen, onClose, currentBackground, onBackgroundChange }: BackgroundModalProps) {
  const safeBackground = currentBackground ?? { type: "color", value: "#FFEB3B" }
  const [selectedType, setSelectedType] = useState<"color" | "image">(safeBackground.type)
  const [selectedColor, setSelectedColor] = useState(safeBackground.type === "color" ? safeBackground.value : "#FFEB3B")
  const [selectedImage, setSelectedImage] = useState(safeBackground.type === "image" ? safeBackground.value : "")

  if (!isOpen) return null

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Verificar se é uma imagem
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas arquivos de imagem.")
      return
    }

    // Verificar tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("A imagem deve ter no máximo 5MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setSelectedImage(result)
      setSelectedType("image")
    }
    reader.readAsDataURL(file)
  }

  const handleApply = () => {
    if (selectedType === "color") {
      onBackgroundChange({ type: "color", value: selectedColor })
    } else {
      if (!selectedImage) {
        alert("Por favor, selecione uma imagem.")
        return
      }
      onBackgroundChange({ type: "image", value: selectedImage })
    }
    onClose()
  }

  const handleColorSelect = (color: string) => {
    setSelectedColor(color)
    setSelectedType("color")
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-lg mx-4">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Alterar Background</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X size={16} />
            </Button>
          </div>

          {/* Seletor de tipo */}
          <div className="mb-6">
            <div className="flex space-x-4">
              <Button
                variant={selectedType === "color" ? "primary" : "outline"}
                onClick={() => setSelectedType("color")}
                className="flex-1"
              >
                <Palette size={16} className="mr-2" />
                Cor Sólida
              </Button>
              <Button
                variant={selectedType === "image" ? "primary" : "outline"}
                onClick={() => setSelectedType("image")}
                className="flex-1"
              >
                <Upload size={16} className="mr-2" />
                Imagem
              </Button>
            </div>
          </div>

          {/* Seção de cores */}
          {selectedType === "color" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cores Predefinidas</label>
                <div className="grid grid-cols-6 gap-2">
                  {coresPredefinidas.map((cor) => (
                    <button
                      key={cor}
                      onClick={() => handleColorSelect(cor)}
                      className={`w-10 h-10 rounded-lg border-2 transition-all ${
                        selectedColor === cor ? "border-blue-500 scale-110" : "border-gray-300 hover:border-gray-400"
                      }`}
                      style={{ backgroundColor: cor }}
                      title={cor}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cor Personalizada</label>
                <div className="flex space-x-3">
                  <input
                    type="color"
                    value={selectedColor}
                    onChange={(e) => handleColorSelect(e.target.value)}
                    className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  <Input
                    value={selectedColor}
                    onChange={(e) => handleColorSelect(e.target.value)}
                    placeholder="#FFFFFF"
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Preview da cor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                <div
                  className="w-full h-20 rounded-lg border border-gray-300"
                  style={{ backgroundColor: selectedColor }}
                />
              </div>
            </div>
          )}

          {/* Seção de imagem */}
          {selectedType === "image" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Selecionar Imagem</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="background-upload"
                  />
                  <label htmlFor="background-upload" className="cursor-pointer">
                    <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-1">Clique para selecionar uma imagem</p>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF até 5MB</p>
                  </label>
                </div>
              </div>

              {/* Preview da imagem */}
              {selectedImage && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                  <div className="w-full h-32 rounded-lg border border-gray-300 overflow-hidden">
                    <img
                      src={selectedImage || "/placeholder.svg"}
                      alt="Preview do background"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="text-xs text-gray-500">
                <p>• A imagem será redimensionada para cobrir toda a etiqueta</p>
                <p>• Recomendamos imagens com boa resolução</p>
                <p>• Evite imagens muito escuras que dificultem a leitura</p>
              </div>
            </div>
          )}

          {/* Botões de ação */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200 mt-6">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={handleApply}>
              Aplicar Background
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
