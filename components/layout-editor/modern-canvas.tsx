"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import type { ElementoLayout, LayoutEtiqueta } from "@/types"

interface ModernCanvasProps {
  layout: LayoutEtiqueta
  selectedElements: ElementoLayout[]
  onElementSelect: (elements: ElementoLayout[], addToSelection?: boolean) => void
  onElementUpdate: (elementId: string, updates: Partial<ElementoLayout>) => void
  onElementsDelete: (elementIds: string[]) => void
  zoom: number
}

export function ModernCanvas({
  layout,
  selectedElements,
  onElementSelect,
  onElementUpdate,
  onElementsDelete,
  zoom,
}: ModernCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [resizeHandle, setResizeHandle] = useState<string | null>(null)
  const [selectionBox, setSelectionBox] = useState<{
    start: { x: number; y: number }
    end: { x: number; y: number }
  } | null>(null)

  // Conversões
  const mmToPx = useCallback((mm: number) => (mm * 96) / 25.4, [])
  const pxToMm = useCallback((px: number) => (px * 25.4) / 96, [])

  // Dimensões do canvas
  const canvasWidth = mmToPx(layout.dimensoes.largura) * zoom
  const canvasHeight = mmToPx(layout.dimensoes.altura) * zoom

  // Background seguro
  const bg = layout.background ?? { type: "color" as const, value: "#FFFFFF" }

  // Handlers de mouse
  const handleMouseDown = useCallback(
    (e: React.MouseEvent, element?: ElementoLayout, handle?: string) => {
      e.stopPropagation()

      if (handle) {
        // Redimensionamento
        setIsResizing(true)
        setResizeHandle(handle)
        setDragStart({ x: e.clientX, y: e.clientY })
        return
      }

      if (element) {
        // Seleção de elemento
        const isSelected = selectedElements.some((el) => el.id === element.id)
        const isMultiSelect = e.ctrlKey || e.metaKey

        if (isMultiSelect) {
          if (isSelected) {
            // Remove da seleção
            onElementSelect(selectedElements.filter((el) => el.id !== element.id))
          } else {
            // Adiciona à seleção
            onElementSelect([...selectedElements, element])
          }
        } else {
          if (!isSelected) {
            onElementSelect([element])
          }
        }

        // Inicia drag
        setIsDragging(true)
        setDragStart({ x: e.clientX, y: e.clientY })
      } else {
        // Clique no canvas vazio - inicia seleção múltipla
        if (!e.ctrlKey && !e.metaKey) {
          onElementSelect([])
        }

        const rect = canvasRef.current?.getBoundingClientRect()
        if (rect) {
          const x = (e.clientX - rect.left) / zoom
          const y = (e.clientY - rect.top) / zoom
          setSelectionBox({ start: { x, y }, end: { x, y } })
        }
      }
    },
    [selectedElements, onElementSelect, zoom],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isResizing && resizeHandle && selectedElements.length === 1) {
        // Redimensionamento
        const element = selectedElements[0]
        const deltaX = (e.clientX - dragStart.x) / zoom
        const deltaY = (e.clientY - dragStart.y) / zoom

        let newWidth = element.dimensoes.largura
        let newHeight = element.dimensoes.altura
        let newX = element.posicao.x
        let newY = element.posicao.y

        switch (resizeHandle) {
          case "se":
            newWidth = Math.max(5, element.dimensoes.largura + pxToMm(deltaX))
            newHeight = Math.max(5, element.dimensoes.altura + pxToMm(deltaY))
            break
          case "sw":
            newWidth = Math.max(5, element.dimensoes.largura - pxToMm(deltaX))
            newHeight = Math.max(5, element.dimensoes.altura + pxToMm(deltaY))
            newX = element.posicao.x + pxToMm(deltaX)
            break
          case "ne":
            newWidth = Math.max(5, element.dimensoes.largura + pxToMm(deltaX))
            newHeight = Math.max(5, element.dimensoes.altura - pxToMm(deltaY))
            newY = element.posicao.y + pxToMm(deltaY)
            break
          case "nw":
            newWidth = Math.max(5, element.dimensoes.largura - pxToMm(deltaX))
            newHeight = Math.max(5, element.dimensoes.altura - pxToMm(deltaY))
            newX = element.posicao.x + pxToMm(deltaX)
            newY = element.posicao.y + pxToMm(deltaY)
            break
        }

        onElementUpdate(element.id, {
          dimensoes: { largura: newWidth, altura: newHeight },
          posicao: { x: newX, y: newY },
        })

        setDragStart({ x: e.clientX, y: e.clientY })
      } else if (isDragging && selectedElements.length > 0) {
        // Arrastar elementos
        const deltaX = pxToMm((e.clientX - dragStart.x) / zoom)
        const deltaY = pxToMm((e.clientY - dragStart.y) / zoom)

        selectedElements.forEach((element) => {
          let newX = element.posicao.x + deltaX
          let newY = element.posicao.y + deltaY

          // Limites do canvas
          newX = Math.max(0, Math.min(newX, layout.dimensoes.largura - element.dimensoes.largura))
          newY = Math.max(0, Math.min(newY, layout.dimensoes.altura - element.dimensoes.altura))

          onElementUpdate(element.id, {
            posicao: { x: newX, y: newY },
          })
        })

        setDragStart({ x: e.clientX, y: e.clientY })
      } else if (selectionBox && canvasRef.current) {
        // Seleção múltipla por arrastar
        const rect = canvasRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / zoom
        const y = (e.clientY - rect.top) / zoom

        setSelectionBox((prev) => (prev ? { ...prev, end: { x, y } } : null))
      }
    },
    [
      isDragging,
      isResizing,
      resizeHandle,
      selectedElements,
      dragStart,
      zoom,
      layout.dimensoes,
      pxToMm,
      onElementUpdate,
      selectionBox,
    ],
  )

  const handleMouseUp = useCallback(() => {
    if (selectionBox && canvasRef.current) {
      // Finalizar seleção múltipla
      const { start, end } = selectionBox
      const minX = Math.min(start.x, end.x)
      const maxX = Math.max(start.x, end.x)
      const minY = Math.min(start.y, end.y)
      const maxY = Math.max(start.y, end.y)

      const selectedInBox = layout.elementos.filter((element) => {
        const elX = mmToPx(element.posicao.x)
        const elY = mmToPx(element.posicao.y)
        const elW = mmToPx(element.dimensoes.largura)
        const elH = mmToPx(element.dimensoes.altura)

        return elX >= minX && elY >= minY && elX + elW <= maxX && elY + elH <= maxY
      })

      onElementSelect(selectedInBox)
    }

    setIsDragging(false)
    setIsResizing(false)
    setResizeHandle(null)
    setSelectionBox(null)
  }, [selectionBox, layout.elementos, mmToPx, onElementSelect])

  // Event listeners
  useEffect(() => {
    if (isDragging || isResizing || selectionBox) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging, isResizing, selectionBox, handleMouseMove, handleMouseUp])

  // Renderizar elemento
  const renderElement = (element: ElementoLayout) => {
    const isSelected = selectedElements.some((el) => el.id === element.id)

    const style: React.CSSProperties = {
      position: "absolute",
      left: mmToPx(element.posicao.x) * zoom,
      top: mmToPx(element.posicao.y) * zoom,
      width: mmToPx(element.dimensoes.largura) * zoom,
      height: mmToPx(element.dimensoes.altura) * zoom,
      cursor: isSelected ? "move" : "pointer",
      backgroundColor: element.propriedades.corFundo || "transparent",
      color: element.propriedades.cor || "#000000",
      fontSize: (element.propriedades.tamanhoFonte || 12) * zoom,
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
      padding: 2 * zoom,
      boxSizing: "border-box",
      border: isSelected ? `2px solid #3b82f6` : "1px solid transparent",
      borderRadius: 2,
      userSelect: "none",
    }

    const getElementContent = () => {
      switch (element.tipo) {
        case "texto":
          if (element.propriedades.campoData) {
            const mockData: Record<string, any> = {
              "produto.nome": "Produto Exemplo",
              "produto.preco": "R$ 15,90",
              "produto.precoPromocional": "R$ 12,90",
              "produto.quantidade": "500",
              "produto.ean": "7891000315507",
              "unidadeMedida.nome": "gramas",
              "unidadeMedida.plural": "gramas",
              "unidadeMedida.abreviacao": "g",
            }
            return mockData[element.propriedades.campoData] || "Campo"
          }
          return element.propriedades.conteudo || "Texto"

        case "imagem":
          return (
            <img
              src={element.propriedades.src || "/placeholder.svg?height=50&width=50"}
              alt="Elemento"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                pointerEvents: "none",
              }}
              draggable={false}
            />
          )

        case "codigo-barras":
          return (
            <div
              style={{
                background: "repeating-linear-gradient(90deg, #000 0px, #000 2px, #fff 2px, #fff 4px)",
                height: "100%",
                width: "100%",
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
                  backgroundColor: element.propriedades.corFundo || "#cccccc",
                }}
              />
            )
          }
          return null

        default:
          return "Elemento"
      }
    }

    return (
      <div
        key={element.id}
        style={style}
        onMouseDown={(e) => handleMouseDown(e, element)}
        className="hover:shadow-lg transition-shadow"
      >
        {getElementContent()}

        {/* Handles de redimensionamento */}
        {isSelected && selectedElements.length === 1 && (
          <>
            {["nw", "ne", "sw", "se"].map((handle) => (
              <div
                key={handle}
                onMouseDown={(e) => handleMouseDown(e, element, handle)}
                style={{
                  position: "absolute",
                  width: 8 * zoom,
                  height: 8 * zoom,
                  backgroundColor: "#3b82f6",
                  border: "1px solid white",
                  borderRadius: "50%",
                  cursor: `${handle}-resize`,
                  ...(handle.includes("n") ? { top: -4 * zoom } : { bottom: -4 * zoom }),
                  ...(handle.includes("w") ? { left: -4 * zoom } : { right: -4 * zoom }),
                }}
              />
            ))}
          </>
        )}
      </div>
    )
  }

  // Estilo do background
  const backgroundStyle: React.CSSProperties = {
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
    position: "relative",
    border: "1px solid #d1d5db",
    borderRadius: 4,
    overflow: "hidden",
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Réguas */}
      <div className="flex items-start space-x-2">
        <div className="flex flex-col items-end">
          {/* Régua horizontal */}
          <div
            style={{ width: canvasWidth, height: 20 }}
            className="bg-gray-100 border-b border-gray-300 relative text-xs"
          >
            {Array.from({ length: Math.ceil(layout.dimensoes.largura / 10) + 1 }, (_, i) => (
              <div
                key={i}
                style={{ left: mmToPx(i * 10) * zoom }}
                className="absolute top-0 h-full border-l border-gray-400 flex items-end justify-center"
              >
                <span className="text-gray-600 pb-1">{i * 10}</span>
              </div>
            ))}
          </div>

          <div className="flex">
            {/* Régua vertical */}
            <div
              style={{ width: 20, height: canvasHeight }}
              className="bg-gray-100 border-r border-gray-300 relative text-xs"
            >
              {Array.from({ length: Math.ceil(layout.dimensoes.altura / 10) + 1 }, (_, i) => (
                <div
                  key={i}
                  style={{ top: mmToPx(i * 10) * zoom }}
                  className="absolute left-0 w-full border-t border-gray-400 flex items-center justify-center"
                >
                  <span className="text-gray-600 -rotate-90 text-xs">{i * 10}</span>
                </div>
              ))}
            </div>

            {/* Canvas principal */}
            <div ref={canvasRef} style={backgroundStyle} onMouseDown={handleMouseDown} className="cursor-crosshair">
              {layout.elementos.map(renderElement)}

              {/* Caixa de seleção múltipla */}
              {selectionBox && (
                <div
                  style={{
                    position: "absolute",
                    left: Math.min(selectionBox.start.x, selectionBox.end.x),
                    top: Math.min(selectionBox.start.y, selectionBox.end.y),
                    width: Math.abs(selectionBox.end.x - selectionBox.start.x),
                    height: Math.abs(selectionBox.end.y - selectionBox.start.y),
                    border: "2px dashed #3b82f6",
                    backgroundColor: "rgba(59, 130, 246, 0.1)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Informações */}
      <div className="flex space-x-4 text-sm text-gray-600">
        <div>Zoom: {Math.round(zoom * 100)}%</div>
        <div>Selecionados: {selectedElements.length}</div>
        <div>
          Dimensões: {layout.dimensoes.largura}×{layout.dimensoes.altura}mm
        </div>
      </div>
    </div>
  )
}
