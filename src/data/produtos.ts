// Produtos de DEMONSTRAÇÃO (dados e preços fictícios).
// Para usar os produtos reais, troque esta lista e as fotos em public/img/.

export type CategoriaId = 'ceramica' | 'texteis' | 'velas' | 'decoracao';

export type Categoria = {
  id: CategoriaId;
  nome: string;
  descricao: string;
};

export type Produto = {
  id: string;
  nome: string;
  categoria: CategoriaId;
  descricao: string;
  /** Preço em centavos, para evitar erros de arredondamento. */
  precoCentavos: number;
  /** Nome base do arquivo em public/img/ (existem as larguras 400 e 800). */
  imagem: string;
  alt: string;
};

export const categorias: Categoria[] = [
  {id: 'ceramica', nome: 'Cerâmica', descricao: 'Vasos, canecas e peças modeladas à mão.'},
  {id: 'texteis', nome: 'Têxteis e crochê', descricao: 'Mantas, panos e peças tecidas com calma.'},
  {id: 'velas', nome: 'Velas e aromas', descricao: 'Velas e difusores para perfumar a casa.'},
  {id: 'decoracao', nome: 'Decoração', descricao: 'Macramê, fibras naturais e detalhes para a casa.'},
];

export const produtos: Produto[] = [
  {
    id: 'vaso-ceramica-rustico',
    nome: 'Vaso de cerâmica rústico',
    categoria: 'ceramica',
    descricao: 'Vaso de argila com acabamento texturizado, ideal para flores secas.',
    precoCentavos: 8900,
    imagem: 'vaso-ceramica',
    alt: 'Três vasos de cerâmica em tom de argila sobre uma mesa clara',
  },
  {
    id: 'canecas-esmaltadas',
    nome: 'Conjunto de 2 canecas esmaltadas',
    categoria: 'ceramica',
    descricao: 'Duas canecas modeladas à mão, perfeitas para o café da manhã.',
    precoCentavos: 12000,
    imagem: 'canecas',
    alt: 'Duas canecas de cerâmica em tom creme sobre uma superfície cinza texturizada',
  },
  {
    id: 'manta-croche',
    nome: 'Manta de crochê',
    categoria: 'texteis',
    descricao: 'Manta macia em fios naturais, para o sofá ou o pé da cama.',
    precoCentavos: 21000,
    imagem: 'manta-croche',
    alt: 'Mantas dobradas em tons de bege, marrom e caramelo, com franjas',
  },
  {
    id: 'panos-de-prato-bordados',
    nome: 'Kit 3 panos de prato bordados',
    categoria: 'texteis',
    descricao: 'Três panos de algodão com bordado delicado feito à mão.',
    precoCentavos: 6500,
    imagem: 'panos-de-prato',
    alt: 'Panos de linho dobrados em tons de branco e bege sobre uma mesa de madeira',
  },
  {
    id: 'vela-lavanda',
    nome: 'Vela aromática de lavanda',
    categoria: 'velas',
    descricao: 'Vela de cera vegetal com óleo essencial de lavanda.',
    precoCentavos: 4500,
    imagem: 'vela-lavanda',
    alt: 'Vela aromática em pote de vidro cercada por flores secas de lavanda',
  },
  {
    id: 'difusor-varetas',
    nome: 'Difusor de varetas',
    categoria: 'velas',
    descricao: 'Difusor de ambiente com varetas naturais e aroma suave.',
    precoCentavos: 5900,
    imagem: 'difusor',
    alt: 'Difusor de vidro com varetas de madeira, iluminado pela luz do sol',
  },
  {
    id: 'quadro-macrame',
    nome: 'Quadro em macramê',
    categoria: 'decoracao',
    descricao: 'Peça de parede em corda de algodão cru, trançada à mão.',
    precoCentavos: 15000,
    imagem: 'macrame',
    alt: 'Painel de macramê em corda de algodão cru pendurado em uma parede branca',
  },
  {
    id: 'cesto-fibra-natural',
    nome: 'Cesto de fibra natural',
    categoria: 'decoracao',
    descricao: 'Cesto trançado em fibra natural, para organizar com charme.',
    precoCentavos: 9800,
    imagem: 'cesto',
    alt: 'Cesto trançado de fibra natural em tom marrom sobre fundo claro',
  },
];

const formatoBRL = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'});

export function formatarPreco(centavos: number): string {
  return formatoBRL.format(centavos / 100);
}

/** Créditos das fotos (Unsplash License). */
export const creditosFotos = [
  {foto: 'Hero', autor: 'Chloe Bolton', perfil: 'https://unsplash.com/@crystalmind_design', pagina: 'https://unsplash.com/photos/ceramic-vases-on-wooden-surface-R0qthXq3jec'},
  {foto: 'Sobre', autor: 'Alexandra Slo', perfil: 'https://unsplash.com/@alexandraslow', pagina: 'https://unsplash.com/photos/a-potters-wheel-surrounded-by-pottery-and-other-items-ZBJhixjB2XY'},
  {foto: 'Vaso', autor: 'Yana Hurska', perfil: 'https://unsplash.com/@yana_hurska', pagina: 'https://unsplash.com/photos/3-brown-clay-vases-on-white-concrete-table-zeGT9j4ltRA'},
  {foto: 'Canecas', autor: 'Mona Jain', perfil: 'https://unsplash.com/@monajain', pagina: 'https://unsplash.com/photos/two-unglazed-ceramic-mugs-on-a-textured-surface-bYhDRxDBlSM'},
  {foto: 'Manta', autor: 'Sergey Sokolov', perfil: 'https://unsplash.com/@svsokolov', pagina: 'https://unsplash.com/photos/a-stack-of-blankets-folded-on-top-of-each-other-4S96_YvLd64'},
  {foto: 'Panos', autor: 'Maite Oñate', perfil: 'https://unsplash.com/@maiteonate', pagina: 'https://unsplash.com/photos/white-textile-on-brown-wooden-table-AXWyDjC_Y3U'},
  {foto: 'Vela', autor: 'Mazin Omron', perfil: 'https://unsplash.com/@mazinomron', pagina: 'https://unsplash.com/photos/a-lavender-blossom-candle-surrounded-by-dried-lavender-flowers-kK_WCpXYX5I'},
  {foto: 'Difusor', autor: 'Chamfjord.', perfil: 'https://unsplash.com/@chamfjord', pagina: 'https://unsplash.com/photos/a-reed-diffuser-sits-on-a-wooden-plate-8bZN2Rd0uME'},
  {foto: 'Macramê', autor: 'la crafter', perfil: 'https://unsplash.com/@lacrafter', pagina: 'https://unsplash.com/photos/a-macrame-hanging-on-a-wall-with-a-tag-yas-CnrBwTw'},
  {foto: 'Cesto', autor: 'Content Pixie', perfil: 'https://unsplash.com/@contentpixie', pagina: 'https://unsplash.com/photos/brown-wicker-basket-B3UekH4qQnw'},
];
