import { loadFont as loadManrope } from '@remotion/google-fonts/Manrope';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const { fontFamily: manrope } = loadManrope();
const { fontFamily: inter } = loadInter();

// Identidade Usina (mesma da LP)
export const C = {
  navy: '#293556',
  navy2: '#1f2d4a',
  navy3: '#16213a',
  coral: '#dc4a30',
  amber: '#f5a82a',
  teal: '#7fc7b8',
  gray: '#8a8e96',
  bg: '#f7f8fb',
  card: '#ffffff',
  border: '#e6e8ee',
  white: '#ffffff',
  textDim: '#c4cbdb',
};

export const GRAD = `linear-gradient(100deg, ${C.coral} 0%, ${C.amber} 50%, ${C.teal} 100%)`;

export const FONT = {
  display: manrope, // headings / wordmark feel
  body: inter,
};

// Grão sutil (SVG turbulence) — atmosfera, igual à LP.
export const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/></filter><rect width='80' height='80' filter='url(%23n)' opacity='.04'/></svg>\")";

// Música opcional: coloque public/track.mp3 e mude p/ true.
export const HAS_TRACK = false;
// Narração opcional: coloque public/narracao.mp3 e mude p/ true.
export const HAS_VOICE = false;
// Áudio único (narração + trilha já mixadas) extraído do MP4 editado por
// fora. Coloque public/audio.mp3 e mude p/ true. Usado na versão Stories.
export const EXT_AUDIO = false;

// Tudo que muda por caso/cliente fica aqui.
export const SCRIPT = {
  shownConversions: 118,
  realSales: 173,
  hiddenPct: 32,
  gains: [
    {
      t: 'Mais lucro com a mesma verba',
      m: 'O algoritmo volta a mirar quem realmente compra — mais venda, mesmo investimento.',
    },
    {
      t: 'Custo por venda menor — e real',
      m: 'Você corta o que queima verba e escala o que traz cliente de verdade.',
    },
    {
      t: 'Campanhas que se otimizam sozinhas',
      m: 'Dado completo no servidor faz o lance inteligente aprender certo, dia após dia.',
    },
    {
      t: 'Escala com segurança, não com fé',
      m: 'CPA e ROAS verdadeiros por campanha — você dobra a aposta sabendo onde.',
    },
  ],
  kpis: [
    { k: 'Faturamento 30d', v: 'R$ 284k', d: '▲ recuperado' },
    { k: 'Vendas', v: '173', d: '+55 que sumiam' },
    { k: 'Custo/venda', v: 'R$ 42', d: 'real, não estimado' },
    { k: 'ROAS', v: '3.8x', d: 'por campanha' },
  ],
  proof: ['Grupo Vidal', 'Chaves Imobiliária'],
  url: 'lp.usinadotempo.com.br',
};
