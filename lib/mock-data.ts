import { LocalStorageManager } from "@/lib/storage"
import type { LayoutEtiqueta } from "@/types"

export function popularDadosFicticios() {
  // Verificar se já existem dados
  if (LocalStorageManager.getProdutos().length > 0) return

  // Criar categorias fictícias
  const categorias = [
    { nome: "Chocolates", descricao: "Chocolates e doces", cor: "#8B4513", ativo: true },
    { nome: "Biscoitos", descricao: "Biscoitos e bolachas", cor: "#DAA520", ativo: true },
    { nome: "Bebidas", descricao: "Refrigerantes e sucos", cor: "#4169E1", ativo: true },
    { nome: "Laticínios", descricao: "Leite, queijo, iogurte", cor: "#32CD32", ativo: true },
    { nome: "Higiene", descricao: "Produtos de higiene", cor: "#FF69B4", ativo: true },
  ]

  const categoriasIds = categorias.map((cat) => LocalStorageManager.saveCategoria(cat).id)

  // Criar unidades de medida fictícias
  const unidades = [
    { nome: "Gramas", abreviacao: "g", plural: "Gramas", ativo: true },
    { nome: "Quilograma", abreviacao: "kg", plural: "Quilogramas", ativo: true },
    { nome: "Litro", abreviacao: "L", plural: "Litros", ativo: true },
    { nome: "Mililitro", abreviacao: "ml", plural: "Mililitros", ativo: true },
    { nome: "Unidade", abreviacao: "un", plural: "Unidades", ativo: true },
  ]

  const unidadesIds = unidades.map((un) => LocalStorageManager.saveUnidadeMedida(un).id)

  // Criar produtos fictícios
  const produtos = [
    {
      sku: "CHOC001",
      ean: "7891000315507",
      nome: "Chocolate ao Leite Premium",
      categoriaId: categoriasIds[0],
      preco: 87.5,
      precoPromocional: 85.5,
      dataInicioPromocao: "2025-01-01",
      dataFimPromocao: "2025-01-31",
      quantidade: 250,
      unidadeMedidaId: unidadesIds[0], // gramas
      dataValidade: "2025-12-31",
      observacoes: "Produto premium com 70% cacau",
      descricao: "Delicioso chocolate ao leite com alta concentração de cacau",
      ativo: true,
    },
    {
      sku: "BISC002",
      ean: "7891000315514",
      nome: "Biscoito Recheado Morango",
      categoriaId: categoriasIds[1],
      preco: 12.9,
      precoPromocional: 9.9,
      dataInicioPromocao: "2025-01-15",
      dataFimPromocao: "2025-02-15",
      quantidade: 140,
      unidadeMedidaId: unidadesIds[0], // gramas
      dataValidade: "2025-08-30",
      observacoes: "Sabor morango",
      descricao: "Biscoito crocante com recheio cremoso de morango",
      ativo: true,
    },
    {
      sku: "BEB003",
      ean: "7891000315521",
      nome: "Refrigerante Cola 2L",
      categoriaId: categoriasIds[2],
      preco: 8.5,
      quantidade: 2,
      unidadeMedidaId: unidadesIds[2], // litros
      dataValidade: "2025-06-30",
      observacoes: "Gelado fica melhor",
      descricao: "Refrigerante sabor cola tradicional",
      ativo: true,
    },
    {
      sku: "LEIT004",
      ean: "7891000315538",
      nome: "Leite Integral UHT",
      categoriaId: categoriasIds[3],
      preco: 4.8,
      quantidade: 1,
      unidadeMedidaId: unidadesIds[2], // litros
      dataValidade: "2025-02-28",
      observacoes: "Manter refrigerado após abrir",
      descricao: "Leite integral longa vida",
      ativo: true,
    },
    {
      sku: "HIG005",
      ean: "7891000315545",
      nome: "Shampoo Anticaspa",
      categoriaId: categoriasIds[4],
      preco: 15.9,
      quantidade: 400,
      unidadeMedidaId: unidadesIds[3], // ml
      observacoes: "Para todos os tipos de cabelo",
      descricao: "Shampoo anticaspa com zinco",
      ativo: true,
    },
  ]

  produtos.forEach((produto) => LocalStorageManager.saveProduto(produto))
}

// Layouts padrão
export function criarLayoutsPadrao() {
  if (LocalStorageManager.getLayouts().length > 0) return

  // Layout 1: Baseado na imagem (10cm x 3.5cm)
  const layout1: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm"> = {
    nome: "Etiqueta Promocional Grande",
    descricao: "Layout para produtos em promoção - 10cm x 3.5cm",
    dimensoes: { largura: 100, altura: 35 }, // em mm
    background: { type: "color", value: "#FFEB3B" }, // Amarelo padrão
    elementos: [
      {
        id: "logo",
        tipo: "imagem",
        posicao: { x: 5, y: 3 },
        dimensoes: { largura: 20, altura: 8 },
        propriedades: {
          src: "/placeholder.svg?height=32&width=80",
        },
      },
      {
        id: "nome-produto",
        tipo: "texto",
        posicao: { x: 5, y: 12 },
        dimensoes: { largura: 60, altura: 8 },
        propriedades: {
          campoData: "produto.nome",
          fonte: "Arial",
          tamanhoFonte: 16,
          cor: "#000000",
          negrito: true,
          alinhamento: "left",
        },
      },
      {
        id: "preco-antigo",
        tipo: "texto",
        posicao: { x: 70, y: 5 },
        dimensoes: { largura: 25, altura: 6 },
        propriedades: {
          conteudo: "De R$ {{produto.preco}}",
          campoData: "produto.preco",
          fonte: "Arial",
          tamanhoFonte: 10,
          cor: "#666666",
          alinhamento: "right",
        },
      },
      {
        id: "preco-promocional",
        tipo: "texto",
        posicao: { x: 70, y: 11 },
        dimensoes: { largura: 25, altura: 10 },
        propriedades: {
          campoData: "produto.precoPromocional",
          fonte: "Arial",
          tamanhoFonte: 24,
          cor: "#000000",
          negrito: true,
          alinhamento: "right",
        },
      },
      {
        id: "badge-desconto",
        tipo: "forma",
        posicao: { x: 85, y: 2 },
        dimensoes: { largura: 12, altura: 6 },
        propriedades: {
          tipoForma: "retangulo",
          corFundo: "#FF0000",
          conteudo: "3% OFF",
          cor: "#FFFFFF",
          tamanhoFonte: 8,
          negrito: true,
        },
      },
      {
        id: "quantidade",
        tipo: "texto",
        posicao: { x: 5, y: 21 },
        dimensoes: { largura: 30, altura: 5 },
        propriedades: {
          conteudo: "{{produto.quantidade}} {{unidadeMedida.plural}}",
          campoData: "produto.quantidade",
          fonte: "Arial",
          tamanhoFonte: 12,
          cor: "#333333",
          alinhamento: "left",
        },
      },
      {
        id: "preco-por-unidade",
        tipo: "texto",
        posicao: { x: 5, y: 26 },
        dimensoes: { largura: 40, altura: 5 },
        propriedades: {
          conteudo: "R$ 0,34 por {{unidadeMedida.nome}}",
          fonte: "Arial",
          tamanhoFonte: 10,
          cor: "#666666",
          alinhamento: "left",
        },
      },
      {
        id: "codigo-barras",
        tipo: "codigo-barras",
        posicao: { x: 50, y: 22 },
        dimensoes: { largura: 45, altura: 10 },
        propriedades: {
          campoData: "produto.ean",
        },
      },
    ],
    css: "",
    html: "",
    ativo: true,
    // Marcar como layout padrão
    thumbnail: "padrao-promocional",
  }

  // Layout 2: Etiqueta média (10cm x 6cm)
  const layout2: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm"> = {
    nome: "Etiqueta Padrão Média",
    descricao: "Layout padrão para produtos - 10cm x 6cm",
    dimensoes: { largura: 100, altura: 60 },
    background: { type: "color", value: "#FFFFFF" }, // Branco
    elementos: [
      {
        id: "nome-produto",
        tipo: "texto",
        posicao: { x: 5, y: 5 },
        dimensoes: { largura: 90, altura: 12 },
        propriedades: {
          campoData: "produto.nome",
          fonte: "Arial",
          tamanhoFonte: 18,
          cor: "#000000",
          negrito: true,
          alinhamento: "center",
        },
      },
      {
        id: "preco",
        tipo: "texto",
        posicao: { x: 5, y: 20 },
        dimensoes: { largura: 90, altura: 15 },
        propriedades: {
          conteudo: "R$ {{produto.preco}}",
          campoData: "produto.preco",
          fonte: "Arial",
          tamanhoFonte: 32,
          cor: "#000000",
          negrito: true,
          alinhamento: "center",
        },
      },
      {
        id: "codigo-barras",
        tipo: "codigo-barras",
        posicao: { x: 10, y: 40 },
        dimensoes: { largura: 80, altura: 15 },
        propriedades: {
          campoData: "produto.ean",
        },
      },
    ],
    css: "",
    html: "",
    ativo: true,
    // Marcar como layout padrão
    thumbnail: "padrao-medio",
  }

  // Layout 3: Etiqueta pequena (6cm x 6cm)
  const layout3: Omit<LayoutEtiqueta, "id" | "criadoEm" | "atualizadoEm"> = {
    nome: "Etiqueta Compacta",
    descricao: "Layout compacto para espaços pequenos - 6cm x 6cm",
    dimensoes: { largura: 60, altura: 60 },
    background: { type: "color", value: "#F3E5F5" }, // Rosa claro
    elementos: [
      {
        id: "nome-produto",
        tipo: "texto",
        posicao: { x: 3, y: 3 },
        dimensoes: { largura: 54, altura: 20 },
        propriedades: {
          campoData: "produto.nome",
          fonte: "Arial",
          tamanhoFonte: 12,
          cor: "#000000",
          negrito: true,
          alinhamento: "center",
        },
      },
      {
        id: "preco",
        tipo: "texto",
        posicao: { x: 3, y: 25 },
        dimensoes: { largura: 54, altura: 15 },
        propriedades: {
          conteudo: "R$ {{produto.preco}}",
          campoData: "produto.preco",
          fonte: "Arial",
          tamanhoFonte: 20,
          cor: "#000000",
          negrito: true,
          alinhamento: "center",
        },
      },
      {
        id: "codigo-barras",
        tipo: "codigo-barras",
        posicao: { x: 5, y: 42 },
        dimensoes: { largura: 50, altura: 12 },
        propriedades: {
          campoData: "produto.ean",
        },
      },
    ],
    css: "",
    html: "",
    ativo: true,
    // Marcar como layout padrão
    thumbnail: "padrao-compacto",
  }

  LocalStorageManager.saveLayout(layout1)
  LocalStorageManager.saveLayout(layout2)
  LocalStorageManager.saveLayout(layout3)
}

// Função para verificar se um layout é padrão
export function isLayoutPadrao(layout: LayoutEtiqueta): boolean {
  const layoutsPadraoNomes = ["Etiqueta Promocional Grande", "Etiqueta Padrão Média", "Etiqueta Compacta"]

  return layoutsPadraoNomes.includes(layout.nome) || (layout.thumbnail && layout.thumbnail.startsWith("padrao-"))
}
