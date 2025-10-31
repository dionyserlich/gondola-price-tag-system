"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface CanvasProps {
  layout: LayoutEtiqueta
  selectedElement: ElementoLayout | null
  onElementSelect: (element: ElementoLayout | null) => void
  onElementUpdate: (elementId: string, updates: Partial<ElementoLayout>) => void
}

export function Canvas({ layout, selectedElement, onElementSelect, onElementUpdate }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  // Converter mm para pixels (assumindo 96 DPI)
  const mmToPx = (mm: number) => (mm * 96) / 25.4
  const pxToMm = (px: number) => (px * 25.4) / 96

  const canvasWidth = mmToPx(layout.dimensoes.largura)
  const canvasHeight = mmToPx(layout.dimensoes.altura)

  // Garantir que sempre exista um background
  const bg = layout.background ?? { type: "color" as const, value: "#FFFFFF" }

  const handleElementClick = (element: ElementoLayout, event: React.MouseEvent) => {
    event.stopPropagation()
    onElementSelect(element)
  }

  const handleCanvasClick = () => {
    onElementSelect(null)
  }

  const handleMouseDown = (element: ElementoLayout, event: React.MouseEvent) => {
    if (selectedElement?.id !== element.id) return

    setIsDragging(true)
    const rect = event.currentTarget.getBoundingClientRect()
    setDragOffset({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }

  const handleMouseMove = (event: MouseEvent) => {
    if (!isDragging || !selectedElement || !canvasRef.current) return

    const canvasRect = canvasRef.current.getBoundingClientRect()
    const newX = pxToMm(event.clientX - canvasRect.left - dragOffset.x)
    const newY = pxToMm(event.clientY - canvasRect.top - dragOffset.y)

    onElementUpdate(selectedElement.id, {
      posicao: {
        x: Math.max(0, Math.min(newX, layout.dimensoes.largura - selectedElement.dimensoes.largura)),
        y: Math.max(0, Math.min(newY, layout.dimensoes.altura - selectedElement.dimensoes.altura)),
      },
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging, selectedElement, dragOffset])

  const renderElement = (element: ElementoLayout) => {
    const isSelected = selectedElement?.id === element.id
    const style = {
      position: "absolute" as const,
      left: mmToPx(element.posicao.x),
      top: mmToPx(element.posicao.y),
      width: mmToPx(element.dimensoes.largura),
      height: mmToPx(element.dimensoes.altura),
      border: isSelected ? "2px solid #3b82f6" : "1px solid transparent",
      cursor: isSelected ? "move" : "pointer",
      backgroundColor: element.propriedades.corFundo || "transparent",
      color: element.propriedades.cor || "#000000",
      fontSize: element.propriedades.tamanhoFonte || 12,
      fontFamily: element.propriedades.fonte || "Arial",
      fontWeight: element.propriedades.negrito ? "bold" : "normal",
      fontStyle: element.propriedades.italico ? "italic" : "normal",
      textAlign: element.propriedades.alinhamento || "left",
      display: "flex",
      alignItems: "center",
      justifyContent:
        element.propriedades.alinhamento === "center"
          ? "center"
          : element.propriedades.alinhamento === "right"
            ? "flex-end"
            : "flex-start",
      padding: "2px",
      boxSizing: "border-box" as const,
    }

    const getElementContent = () => {
      switch (element.tipo) {
        case "texto":
          if (element.propriedades.campoData) {
            // Simular dados do produto
            const mockData: Record<string, any> = {
              "produto.nome": "List item",
              "produto.preco": "87,50",
              "produto.precoPromocional": "85,50",
              "produto.quantidade": "250",
              "produto.ean": "7891000315507",
              "unidadeMedida.nome": "grama",
              "unidadeMedida.plural": "gramas",
              "unidadeMedida.abreviacao": "g",
            }
            return mockData[element.propriedades.campoData] || element.propriedades.conteudo || "Campo não encontrado"
          }
          return element.propriedades.conteudo || "Texto"
        case "imagem":
          return (
            <img
              src={element.propriedades.src || "/placeholder.svg?height=50&width=50"}
              alt="Elemento"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          )
        case "codigo-barras":
          return (
            <div
              style={{
                background: "repeating-linear-gradient(90deg, #000 0px, #000 2px, #fff 2px, #fff 4px)",
                height: "100%",
              }}
            />
          )
        case "forma":
          if (element.propriedades.tipoForma === "circulo") {
            return (
              <div
                style={{
                  borderRadius: "50%",
                  width: "100%",
                  height: "100%",
                  backgroundColor: element.propriedades.corFundo,
                }}
              />
            )
          }
          return element.propriedades.conteudo || ""
        default:
          return "Elemento"
      }
    }

    return (
      <div
        key={element.id}
        style={style}
        onClick={(e) => handleElementClick(element, e)}
        onMouseDown={(e) => handleMouseDown(element, e)}
      >
        {getElementContent()}
        {isSelected && (
          <>
            {/* Handles de redimensionamento */}
            <div
              style={{
                position: "absolute",
                right: -4,
                bottom: -4,
                width: 8,
                height: 8,
                backgroundColor: "#3b82f6",
                cursor: "se-resize",
              }}
            />
          </>
        )}
      </div>
    )
  }

  // Estilo do background
  const backgroundStyle = {
    width: canvasWidth,
    height: canvasHeight,
    ...(bg.type === "color"
      ? { backgroundColor: bg.value }
      : {
          backgroundImage: `url(${bg.value})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }),
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Réguas */}
      <div className="flex items-start space-x-2">
        {/* Régua horizontal */}
        <div className="flex flex-col items-end">
          <div style={{ width: canvasWidth, height: 20 }} className="bg-gray-100 border-b border-gray-300 relative">
            {Array.from({ length: Math.ceil(layout.dimensoes.largura / 10) + 1 }, (_, i) => (
              <div
                key={i}
                style={{ left: mmToPx(i * 10) }}
                className="absolute top-0 h-full border-l border-gray-400 flex items-end justify-center"
              >
                <span className="text-xs text-gray-600 pb-1">{i * 10}</span>
              </div>
            ))}
          </div>

          {/* Canvas principal */}
          <div className="flex">
            {/* Régua vertical */}
            <div style={{ width: 20, height: canvasHeight }} className="bg-gray-100 border-r border-gray-300 relative">
              {Array.from({ length: Math.ceil(layout.dimensoes.altura / 10) + 1 }, (_, i) => (
                <div
                  key={i}
                  style={{ top: mmToPx(i * 10) }}
                  className="absolute left-0 w-full border-t border-gray-400 flex items-center justify-center"
                >
                  <span className="text-xs text-gray-600 -rotate-90">{i * 10}</span>
                </div>
              ))}
            </div>

            {/* Área da etiqueta */}
            <div
              ref={canvasRef}
              style={backgroundStyle}
              className="relative border border-gray-400 cursor-crosshair"
              onClick={handleCanvasClick}
            >
              {layout.elementos.map(renderElement)}
            </div>
          </div>
        </div>
      </div>

      {/* Informações das dimensões */}
      <div className="flex space-x-4 text-sm text-gray-600">
        <div>Largura: {layout.dimensoes.largura}mm</div>
        <div>Altura: {layout.dimensoes.altura}mm</div>
        <div>
          Background: {bg.type === "color" ? "Cor sólida" : "Imagem"}
          {bg.type === "color" && (
            <span
              className="inline-block w-4 h-4 ml-2 border border-gray-300 rounded"
              style={{ backgroundColor: bg.value }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
