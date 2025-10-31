// Unidade de Medida
export interface UnidadeMedida {
  id: string
  nome: string // "Quilograma", "Litro", "Unidade"
  abreviacao: string // "kg", "L", "un"
  plural: string // "Quilogramas", "Litros", "Unidades"
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
}

// Categoria
export interface Categoria {
  id: string
  nome: string
  descricao?: string
  cor?: string // hex color para identificação visual
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
}

// Produto
export interface Produto {
  id: string
  sku: string
  ean: string
  nome: string
  categoriaId: string
  preco: number
  precoPromocional?: number
  dataInicioPromocao?: string
  dataFimPromocao?: string
  quantidade: number
  unidadeMedidaId: string
  dataValidade?: string
  observacoes?: string
  descricao?: string
  imagem?: string // base64 ou blob URL
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
}

// Elemento do Layout
export interface ElementoLayout {
  id: string
  tipo: "texto" | "imagem" | "forma" | "codigo-barras"
  posicao: { x: number; y: number }
  dimensoes: { largura: number; altura: number }
  propriedades: {
    // Para texto
    conteudo?: string
    campoData?: string // campo do produto a ser exibido
    fonte?: string
    tamanhoFonte?: number
    cor?: string
    alinhamento?: "left" | "center" | "right"
    negrito?: boolean
    italico?: boolean
    // Para unidade de medida específico
    formatoUnidade?: "nome" | "abreviacao" | "plural"
    // Para imagem
    src?: string
    // Para forma
    tipoForma?: "retangulo" | "circulo" | "linha"
    corFundo?: string
    corBorda?: string
    espessuraBorda?: number
  }
}

// Layout de Etiqueta
export interface LayoutEtiqueta {
  id: string
  nome: string
  descricao?: string
  dimensoes: { largura: number; altura: number } // em mm
  elementos: ElementoLayout[]
  background: {
    type: "color" | "image"
    value: string
  }
  css: string
  html: string
  thumbnail?: string // preview em base64
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
}

// Lote de Etiquetas
export interface LoteEtiquetas {
  id: string
  nome: string
  descricao?: string
  produtoIds: string[]
  layoutId: string
  configuracoes: {
    etiquetasPorPagina: number
    margens: { top: number; right: number; bottom: number; left: number }
    espacamento: { horizontal: number; vertical: number }
  }
  status: "rascunho" | "finalizado" | "impresso"
  criadoEm: string
  atualizadoEm: string
}

// Configurações do Sistema
export interface ConfiguracaoSistema {
  versao: string
  ultimoBackup?: string
  configuracoesPadrao: {
    unidadeMedidaPadrao: string
    categoriaPadrao: string
    layoutPadrao: string
  }
  preferenciasInterface: {
    tema: "claro" | "escuro"
    idioma: "pt-BR"
  }
}

// Formato de Exportação/Importação
export interface ExportData {
  versao: string
  exportadoEm: string
  aplicacao: "gondola-etiquetas"
  dados: {
    produtos: Produto[]
    categorias: Categoria[]
    unidadesMedida: UnidadeMedida[]
    layouts: LayoutEtiqueta[]
    lotes: LoteEtiquetas[]
    configuracoes: ConfiguracaoSistema
  }
}

// Tipos para formulários
export type ProdutoFormData = Omit<Produto, "id" | "criadoEm" | "atualizadoEm">
export type CategoriaFormData = Omit<Categoria, "id" | "criadoEm" | "atualizadoEm">
export type UnidadeMedidaFormData = Omit<UnidadeMedida, "id" | "criadoEm" | "atualizadoEm">
