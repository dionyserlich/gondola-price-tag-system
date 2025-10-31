"use client"

import { useState, useEffect } from "react"
import { LocalStorageManager } from "@/lib/storage"
import type { Produto, Categoria, UnidadeMedida } from "@/types"

// Hook para produtos
export function useProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)

  const carregarProdutos = () => {
    setLoading(true)
    const produtosCarregados = LocalStorageManager.getProdutos()
    setProdutos(produtosCarregados)
    setLoading(false)
  }

  useEffect(() => {
    carregarProdutos()
  }, [])

  const adicionarProduto = (produto: Omit<Produto, "id" | "criadoEm" | "atualizadoEm">) => {
    const novoProduto = LocalStorageManager.saveProduto(produto)
    setProdutos((prev) => [...prev, novoProduto])
    return novoProduto
  }

  const atualizarProduto = (id: string, dadosAtualizados: Partial<Produto>) => {
    const produtoAtualizado = LocalStorageManager.updateProduto(id, dadosAtualizados)
    if (produtoAtualizado) {
      setProdutos((prev) => prev.map((p) => (p.id === id ? produtoAtualizado : p)))
    }
    return produtoAtualizado
  }

  const removerProduto = (id: string) => {
    const sucesso = LocalStorageManager.deleteProduto(id)
    if (sucesso) {
      setProdutos((prev) => prev.filter((p) => p.id !== id))
    }
    return sucesso
  }

  return {
    produtos,
    loading,
    adicionarProduto,
    atualizarProduto,
    removerProduto,
    recarregar: carregarProdutos,
  }
}

// Hook para categorias
export function useCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)

  const carregarCategorias = () => {
    setLoading(true)
    const categoriasCarregadas = LocalStorageManager.getCategorias()
    setCategorias(categoriasCarregadas)
    setLoading(false)
  }

  useEffect(() => {
    carregarCategorias()
  }, [])

  const adicionarCategoria = (categoria: Omit<Categoria, "id" | "criadoEm" | "atualizadoEm">) => {
    const novaCategoria = LocalStorageManager.saveCategoria(categoria)
    setCategorias((prev) => [...prev, novaCategoria])
    return novaCategoria
  }

  const atualizarCategoria = (id: string, dadosAtualizados: Partial<Categoria>) => {
    const categoriaAtualizada = LocalStorageManager.updateCategoria(id, dadosAtualizados)
    if (categoriaAtualizada) {
      setCategorias((prev) => prev.map((c) => (c.id === id ? categoriaAtualizada : c)))
    }
    return categoriaAtualizada
  }

  const removerCategoria = (id: string) => {
    const sucesso = LocalStorageManager.deleteCategoria(id)
    if (sucesso) {
      setCategorias((prev) => prev.filter((c) => c.id !== id))
    }
    return sucesso
  }

  return {
    categorias,
    loading,
    adicionarCategoria,
    atualizarCategoria,
    removerCategoria,
    recarregar: carregarCategorias,
  }
}

// Hook para unidades de medida
export function useUnidadesMedida() {
  const [unidadesMedida, setUnidadesMedida] = useState<UnidadeMedida[]>([])
  const [loading, setLoading] = useState(true)

  const carregarUnidadesMedida = () => {
    setLoading(true)
    const unidadesCarregadas = LocalStorageManager.getUnidadesMedida()
    setUnidadesMedida(unidadesCarregadas)
    setLoading(false)
  }

  useEffect(() => {
    carregarUnidadesMedida()
  }, [])

  const adicionarUnidadeMedida = (unidade: Omit<UnidadeMedida, "id" | "criadoEm" | "atualizadoEm">) => {
    const novaUnidade = LocalStorageManager.saveUnidadeMedida(unidade)
    setUnidadesMedida((prev) => [...prev, novaUnidade])
    return novaUnidade
  }

  const atualizarUnidadeMedida = (id: string, dadosAtualizados: Partial<UnidadeMedida>) => {
    const unidadeAtualizada = LocalStorageManager.updateUnidadeMedida(id, dadosAtualizados)
    if (unidadeAtualizada) {
      setUnidadesMedida((prev) => prev.map((u) => (u.id === id ? unidadeAtualizada : u)))
    }
    return unidadeAtualizada
  }

  const removerUnidadeMedida = (id: string) => {
    const sucesso = LocalStorageManager.deleteUnidadeMedida(id)
    if (sucesso) {
      setUnidadesMedida((prev) => prev.filter((u) => u.id !== id))
    }
    return sucesso
  }

  return {
    unidadesMedida,
    loading,
    adicionarUnidadeMedida,
    atualizarUnidadeMedida,
    removerUnidadeMedida,
    recarregar: carregarUnidadesMedida,
  }
}

// Hook para exportação/importação
export function useImportExport() {
  const exportarDados = () => {
    const dados = LocalStorageManager.exportarDados()
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.download = `gondola-backup-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importarDados = (arquivo: File): Promise<{ sucesso: boolean; mensagem: string }> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const dados = JSON.parse(e.target?.result as string)
          const resultado = LocalStorageManager.importarDados(dados)
          resolve(resultado)
        } catch (error) {
          resolve({ sucesso: false, mensagem: "Arquivo inválido ou corrompido" })
        }
      }
      reader.readAsText(arquivo)
    })
  }

  return { exportarDados, importarDados }
}
