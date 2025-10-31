import type {
  Produto,
  Categoria,
  UnidadeMedida,
  LayoutEtiqueta,
  LoteEtiquetas,
  ConfiguracaoSistema,
  ExportData,
} from "@/types"

// Chaves do localStorage
const STORAGE_KEYS = {
  PRODUTOS: "gondola_produtos",
  CATEGORIAS: "gondola_categorias",
  UNIDADES_MEDIDA: "gondola_unidades_medida",
  LAYOUTS: "gondola_layouts",
  LOTES: "gondola_lotes",
  CONFIGURACOES: "gondola_configuracoes",
} as const

// Utilitários
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

function getCurrentTimestamp(): string {
  return new Date().toISOString()
}

// Classe principal do Storage
export class LocalStorageManager {
  // Produtos
  static getProdutos(): Produto[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUTOS)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Erro ao carregar produtos:", error)
      return []
    }
  }

  static saveProduto(produto: Omit<Produto, "id" | "criadoEm" | "atualizadoEm">): Produto {
    const produtos = this.getProdutos()
    const novoProduto: Produto = {
      ...produto,
      id: generateId(),
      criadoEm: getCurrentTimestamp(),
      atualizadoEm: getCurrentTimestamp(),
    }

    produtos.push(novoProduto)
    localStorage.setItem(STORAGE_KEYS.PRODUTOS, JSON.stringify(produtos))
    return novoProduto
  }

  static updateProduto(id: string, dadosAtualizados: Partial<Produto>): Produto | null {
    const produtos = this.getProdutos()
    const index = produtos.findIndex((p) => p.id === id)

    if (index === -1) return null

    produtos[index] = {
      ...produtos[index],
      ...dadosAtualizados,
      atualizadoEm: getCurrentTimestamp(),
    }

    localStorage.setItem(STORAGE_KEYS.PRODUTOS, JSON.stringify(produtos))
    return produtos[index]
  }

  static deleteProduto(id: string): boolean {
    const produtos = this.getProdutos()
    const produtosFiltrados = produtos.filter((p) => p.id !== id)

    if (produtosFiltrados.length === produtos.length) return false

    localStorage.setItem(STORAGE_KEYS.PRODUTOS, JSON.stringify(produtosFiltrados))
    return true
  }

  static getProdutoById(id: string): Produto | null {
    const produtos = this.getProdutos()
    return produtos.find((p) => p.id === id) || null
  }

  // Categorias
  static getCategorias(): Categoria[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIAS)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Erro ao carregar categorias:", error)
      return []
    }
  }

  static saveCategoria(categoria: Omit<Categoria, "id" | "criadoEm" | "atualizadoEm">): Categoria {
    const categorias = this.getCategorias()
    const novaCategoria: Categoria = {
      ...categoria,
      id: generateId(),
      criadoEm: getCurrentTimestamp(),
      atualizadoEm: getCurrentTimestamp(),
    }

    categorias.push(novaCategoria)
    localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(categorias))
    return novaCategoria
  }

  static updateCategoria(id: string, dadosAtualizados: Partial<Categoria>): Categoria | null {
    const categorias = this.getCategorias()
    const index = categorias.findIndex((c) => c.id === id)

    if (index === -1) return null

    categorias[index] = {
      ...categorias[index],
      ...dadosAtualizados,
      atualizadoEm: getCurrentTimestamp(),
    }

    localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(categorias))
    return categorias[index]
  }

  static deleteCategoria(id: string): boolean {
    const categorias = this.getCategorias()
    const categoriasFiltradas = categorias.filter((c) => c.id !== id)

    if (categoriasFiltradas.length === categorias.length) return false

    localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(categoriasFiltradas))
    return true
  }

  // Unidades de Medida
  static getUnidadesMedida(): UnidadeMedida[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.UNIDADES_MEDIDA)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Erro ao carregar unidades de medida:", error)
      return []
    }
  }

  static saveUnidadeMedida(unidade: Omit<UnidadeMedida, "id" | "criadoEm" | "atualizadoEm">): UnidadeMedida {
    const unidades = this.getUnidadesMedida()
    const novaUnidade: UnidadeMedida = {
      ...unidade,
      id: generateId(),
      criadoEm: getCurrentTimestamp(),
      atualizadoEm: getCurrentTimestamp(),
    }

    unidades.push(novaUnidade)
    localStorage.setItem(STORAGE_KEYS.UNIDADES_MEDIDA, JSON.stringify(unidades))
    return novaUnidade
  }

  static updateUnidadeMedida(id: string, dadosAtualizados: Partial<UnidadeMedida>): UnidadeMedida | null {
    const unidades = this.getUnidadesMedida()
    const index = unidades.findIndex((u) => u.id === id)

    if (index === -1) return null

    unidades[index] = {
      ...unidades[index],
      ...dadosAtualizados,
      atualizadoEm: getCurrentTimestamp(),
    }

    localStorage.setItem(STORAGE_KEYS.UNIDADES_MEDIDA, JSON.stringify(unidades))
    return unidades[index]
  }

  static deleteUnidadeMedida(id: string): boolean {
    const unidades = this.getUnidadesMedida()
    const unidadesFiltradas = unidades.filter((u) => u.id !== id)

    if (unidadesFiltradas.length === unidades.length) return false

    localStorage.setItem(STORAGE_KEYS.UNIDADES_MEDIDA, JSON.stringify(unidadesFiltradas))
    return true
  }

  // Layouts
  static getLayouts(): LayoutEtiqueta[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LAYOUTS)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Erro ao carregar layouts:", error)
      return []
    }
  }

  static saveLayout(layout: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm">): LayoutEtiqueta {
    const layouts = this.getLayouts()
    const novoLayout: LayoutEtiqueta = {
      ...layout,
      id: generateId(),
      criadoEm: getCurrentTimestamp(),
      atualizadoEm: getCurrentTimestamp(),
    }

    layouts.push(novoLayout)
    localStorage.setItem(STORAGE_KEYS.LAYOUTS, JSON.stringify(layouts))
    return novoLayout
  }

  static updateLayout(id: string, dadosAtualizados: Partial<LayoutEtiqueta>): LayoutEtiqueta | null {
    const layouts = this.getLayouts()
    const index = layouts.findIndex((l) => l.id === id)

    if (index === -1) return null

    layouts[index] = {
      ...layouts[index],
      ...dadosAtualizados,
      atualizadoEm: getCurrentTimestamp(),
    }

    localStorage.setItem(STORAGE_KEYS.LAYOUTS, JSON.stringify(layouts))
    return layouts[index]
  }

  // Lotes
  static getLotes(): LoteEtiquetas[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOTES)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Erro ao carregar lotes:", error)
      return []
    }
  }

  static saveLote(lote: Omit<LoteEtiquetas, "id" | "criadoEm" | "atualizadoEm">): LoteEtiquetas {
    const lotes = this.getLotes()
    const novoLote: LoteEtiquetas = {
      ...lote,
      id: generateId(),
      criadoEm: getCurrentTimestamp(),
      atualizadoEm: getCurrentTimestamp(),
    }

    lotes.push(novoLote)
    localStorage.setItem(STORAGE_KEYS.LOTES, JSON.stringify(lotes))
    return novoLote
  }

  // Configurações
  static getConfiguracoes(): ConfiguracaoSistema {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONFIGURACOES)
      return data ? JSON.parse(data) : this.getConfiguracoesDefault()
    } catch (error) {
      console.error("Erro ao carregar configurações:", error)
      return this.getConfiguracoesDefault()
    }
  }

  static saveConfiguracoes(config: ConfiguracaoSistema): void {
    localStorage.setItem(STORAGE_KEYS.CONFIGURACOES, JSON.stringify(config))
  }

  private static getConfiguracoesDefault(): ConfiguracaoSistema {
    return {
      versao: "1.0.0",
      configuracoesPadrao: {
        unidadeMedidaPadrao: "",
        categoriaPadrao: "",
        layoutPadrao: "",
      },
      preferenciasInterface: {
        tema: "claro",
        idioma: "pt-BR",
      },
    }
  }

  // Exportação e Importação
  static exportarDados(): ExportData {
    return {
      versao: "1.0.0",
      exportadoEm: getCurrentTimestamp(),
      aplicacao: "gondola-etiquetas",
      dados: {
        produtos: this.getProdutos(),
        categorias: this.getCategorias(),
        unidadesMedida: this.getUnidadesMedida(),
        layouts: this.getLayouts(),
        lotes: this.getLotes(),
        configuracoes: this.getConfiguracoes(),
      },
    }
  }

  static importarDados(dadosImportados: ExportData): { sucesso: boolean; mensagem: string } {
    try {
      // Validar estrutura dos dados
      if (!dadosImportados.dados || !dadosImportados.versao) {
        return { sucesso: false, mensagem: "Formato de arquivo inválido" }
      }

      // Fazer backup dos dados atuais
      const backupAtual = this.exportarDados()
      localStorage.setItem("gondola_backup_pre_import", JSON.stringify(backupAtual))

      // Importar dados
      const { dados } = dadosImportados

      if (dados.produtos) {
        localStorage.setItem(STORAGE_KEYS.PRODUTOS, JSON.stringify(dados.produtos))
      }
      if (dados.categorias) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIAS, JSON.stringify(dados.categorias))
      }
      if (dados.unidadesMedida) {
        localStorage.setItem(STORAGE_KEYS.UNIDADES_MEDIDA, JSON.stringify(dados.unidadesMedida))
      }
      if (dados.layouts) {
        localStorage.setItem(STORAGE_KEYS.LAYOUTS, JSON.stringify(dados.layouts))
      }
      if (dados.lotes) {
        localStorage.setItem(STORAGE_KEYS.LOTES, JSON.stringify(dados.lotes))
      }
      if (dados.configuracoes) {
        localStorage.setItem(STORAGE_KEYS.CONFIGURACOES, JSON.stringify(dados.configuracoes))
      }

      return { sucesso: true, mensagem: "Dados importados com sucesso!" }
    } catch (error) {
      console.error("Erro na importação:", error)
      return { sucesso: false, mensagem: "Erro ao importar dados. Verifique o arquivo." }
    }
  }

  // Utilitários para relacionamentos
  static getProdutoComDetalhes(id: string) {
    const produto = this.getProdutoById(id)
    if (!produto) return null

    const categoria = this.getCategorias().find((c) => c.id === produto.categoriaId)
    const unidadeMedida = this.getUnidadesMedida().find((u) => u.id === produto.unidadeMedidaId)

    return {
      ...produto,
      categoria,
      unidadeMedida,
    }
  }

  // Inicialização com dados padrão
  static inicializarDadosPadrao(): void {
    // Criar unidades de medida padrão se não existirem
    if (this.getUnidadesMedida().length === 0) {
      const unidadesPadrao = [
        { nome: "Unidade", abreviacao: "un", plural: "Unidades", ativo: true },
        { nome: "Quilograma", abreviacao: "kg", plural: "Quilogramas", ativo: true },
        { nome: "Grama", abreviacao: "g", plural: "Gramas", ativo: true },
        { nome: "Litro", abreviacao: "L", plural: "Litros", ativo: true },
        { nome: "Mililitro", abreviacao: "ml", plural: "Mililitros", ativo: true },
        { nome: "Metro", abreviacao: "m", plural: "Metros", ativo: true },
        { nome: "Centímetro", abreviacao: "cm", plural: "Centímetros", ativo: true },
      ]

      unidadesPadrao.forEach((unidade) => this.saveUnidadeMedida(unidade))
    }

    // Criar categorias padrão se não existirem
    if (this.getCategorias().length === 0) {
      const categoriasPadrao = [
        { nome: "Alimentação", descricao: "Produtos alimentícios", cor: "#22c55e", ativo: true },
        { nome: "Bebidas", descricao: "Bebidas em geral", cor: "#3b82f6", ativo: true },
        { nome: "Limpeza", descricao: "Produtos de limpeza", cor: "#f59e0b", ativo: true },
        { nome: "Higiene", descricao: "Produtos de higiene pessoal", cor: "#8b5cf6", ativo: true },
        { nome: "Outros", descricao: "Produtos diversos", cor: "#6b7280", ativo: true },
      ]

      categoriasPadrao.forEach((categoria) => this.saveCategoria(categoria))
    }
  }
}
