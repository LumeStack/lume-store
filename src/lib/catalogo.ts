export type Categoria = "roupa" | "acessorio" | "casa";

export type Produto = {
  id: string;
  slug: string;
  nome: string;
  descricao: string;
  categoria: Categoria;
  precoCentavos: number;
  estoque: number;
  pesoGramas: number;
  /** Caminho da foto em /public. Sem foto, a loja mostra uma ilustração da categoria. */
  imagem: string | null;
};

export const NOMES_CATEGORIA: Record<Categoria, string> = {
  roupa: "Roupa",
  acessorio: "Acessório",
  casa: "Casa",
};

/** Catálogo fixo. Não muda com o uso da loja, então é igual para todo mundo. */
export const PRODUTOS: readonly Produto[] = [
  { id: "p01", slug: "camiseta-basica-algodao", nome: "Camiseta Básica de Algodão", categoria: "roupa", precoCentavos: 4990, estoque: 25, pesoGramas: 200, descricao: "Camiseta de algodão macio, gola redonda e modelagem reta. Vai com tudo." },
  { id: "p02", slug: "moletom-canguru-cinza", nome: "Moletom Canguru Cinza", categoria: "roupa", precoCentavos: 15990, estoque: 8, pesoGramas: 700, descricao: "Moletom com capuz, bolso canguru e punho canelado. Quentinho sem pesar." },
  { id: "p03", slug: "calca-jeans-reta", nome: "Calça Jeans Reta", categoria: "roupa", precoCentavos: 13990, estoque: 12, pesoGramas: 600, descricao: "Jeans azul médio de corte reto, com cinco bolsos." },
  { id: "p04", slug: "jaqueta-corta-vento", nome: "Jaqueta Corta-vento", categoria: "roupa", precoCentavos: 18990, estoque: 5, pesoGramas: 400, descricao: "Jaqueta leve que segura vento e garoa. Dobra e cabe na bolsa." },
  { id: "p05", slug: "vestido-midi-floral", nome: "Vestido Midi Floral", categoria: "roupa", precoCentavos: 12990, estoque: 7, pesoGramas: 300, descricao: "Vestido midi estampado, tecido fresco e alças reguláveis." },
  { id: "p06", slug: "kit-meias-cano-alto", nome: "Kit 3 Meias Cano Alto", categoria: "roupa", precoCentavos: 3490, estoque: 40, pesoGramas: 150, descricao: "Três pares de meia cano alto em algodão, cores neutras." },
  { id: "p07", slug: "bone-aba-curva", nome: "Boné Aba Curva", categoria: "acessorio", precoCentavos: 5990, estoque: 15, pesoGramas: 150, descricao: "Boné de sarja com regulagem traseira. Tamanho único." },
  { id: "p08", slug: "mochila-urbana-20l", nome: "Mochila Urbana 20 L", categoria: "acessorio", precoCentavos: 19990, estoque: 6, pesoGramas: 900, descricao: "Mochila com divisória para notebook de até 15 polegadas e bolso lateral para garrafa." },
  { id: "p09", slug: "oculos-de-sol-redondo", nome: "Óculos de Sol Redondo", categoria: "acessorio", precoCentavos: 8990, estoque: 10, pesoGramas: 100, descricao: "Armação redonda leve com lentes de proteção UV." },
  { id: "p10", slug: "relogio-analogico-couro", nome: "Relógio Analógico com Pulseira de Couro", categoria: "acessorio", precoCentavos: 24990, estoque: 3, pesoGramas: 200, descricao: "Relógio de mostrador simples, pulseira de couro marrom e fecho de fivela." },
  { id: "p11", slug: "garrafa-termica-500ml", nome: "Garrafa Térmica 500 ml", categoria: "acessorio", precoCentavos: 7990, estoque: 20, pesoGramas: 450, descricao: "Mantém a bebida gelada por 12 horas e quente por 6 horas." },
  { id: "p12", slug: "carteira-slim", nome: "Carteira Slim", categoria: "acessorio", precoCentavos: 6990, estoque: 14, pesoGramas: 100, descricao: "Carteira fina com espaço para seis cartões e notas dobradas." },
  { id: "p13", slug: "caneca-ceramica-350ml", nome: "Caneca de Cerâmica 350 ml", categoria: "casa", precoCentavos: 3990, estoque: 30, pesoGramas: 400, descricao: "Caneca de cerâmica esmaltada. Pode ir ao micro-ondas e à lava-louças." },
  { id: "p14", slug: "almofada-linho", nome: "Almofada Decorativa de Linho", categoria: "casa", precoCentavos: 5990, estoque: 9, pesoGramas: 500, descricao: "Almofada 45 x 45 cm com capa de linho removível." },
  { id: "p15", slug: "luminaria-de-mesa", nome: "Luminária de Mesa", categoria: "casa", precoCentavos: 14990, estoque: 4, pesoGramas: 1200, descricao: "Luminária articulada com cúpula de metal. Lâmpada vendida separadamente." },
  { id: "p16", slug: "manta-trico", nome: "Manta de Sofá em Tricô", categoria: "casa", precoCentavos: 16990, estoque: 6, pesoGramas: 1100, descricao: "Manta 1,20 x 1,60 m em tricô grosso, macia e pesadinha." },
  { id: "p17", slug: "vela-aromatica-lavanda", nome: "Vela Aromática de Lavanda", categoria: "casa", precoCentavos: 4490, estoque: 18, pesoGramas: 300, descricao: "Vela em pote de vidro com cerca de 30 horas de queima." },
  { id: "p18", slug: "kit-toalhas-banho", nome: "Kit 2 Toalhas de Banho", categoria: "casa", precoCentavos: 11990, estoque: 8, pesoGramas: 1500, descricao: "Duas toalhas de banho felpudas, 100% algodão." },
].map((p) => ({ ...p, categoria: p.categoria as Categoria, imagem: `/produtos/${p.slug}.jpg` }));

export function buscarProdutoPorId(id: string): Produto | undefined {
  return PRODUTOS.find((p) => p.id === id);
}

export function buscarProdutoPorSlug(slug: string): Produto | undefined {
  return PRODUTOS.find((p) => p.slug === slug);
}

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function pesquisarProdutos(termo: string): Produto[] {
  const alvo = normalizar(termo);
  if (!alvo) return [...PRODUTOS];
  return PRODUTOS.filter((p) => normalizar(`${p.nome} ${p.descricao} ${NOMES_CATEGORIA[p.categoria]}`).includes(alvo));
}
