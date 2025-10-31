"use client"

import { useState } from "react"
import { ProdutosManager } from "./produtos-manager"
import { ProdutoForm } from "@/components/produtos/produto-form"
import type { Produto } from "@/types"

export function ProdutosSection() {
  const [currentView, setCurrentView] = useState<"manager" | "form">("manager")
  const [editingProduct, setEditingProduct] = useState<Produto | null>(null)

  const handleCreateNew = () => {
    setEditingProduct(null)
    setCurrentView("form")
  }

  const handleEditProduct = (product: Produto) => {
    setEditingProduct(product)
    setCurrentView("form")
  }

  const handleBackToManager = () => {
    setEditingProduct(null)
    setCurrentView("manager")
  }

  if (currentView === "form") {
    return <ProdutoForm product={editingProduct} onBack={handleBackToManager} />
  }

  return <ProdutosManager onCreateNew={handleCreateNew} onEditProduct={handleEditProduct} />
}
