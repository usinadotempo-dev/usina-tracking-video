// Sincronia da versão Stories com a narração do MP4 editado por fora.
// Timestamps informados (início de cada bloco, em segundos):
//   Hook 0 · A perda 5 · Como funciona 18 · O que você ganha 31
//   O dashboard 44 · CTA 51 · fim = TOTAL (ver abaixo)
//
// >>> AJUSTAR `ctaSeconds` para (duração total do MP4 − 51). <<<
//     Ex.: se o vídeo tem 1:02 (62s), ctaSeconds = 62 - 51 = 11.

export const FPS = 30;
const F = (sec: number) => Math.round(sec * FPS);

const SECONDS = {
  hook: 5, // 0 → 5
  loss: 13, // 5 → 18
  how: 13, // 18 → 31
  gains: 13, // 31 → 44
  dash: 7, // 44 → 51
  cta: 12, // 51 → 63  (MP4 editado = 1:03)
};

export const STORIES = {
  hook: F(SECONDS.hook),
  loss: F(SECONDS.loss),
  how: F(SECONDS.how),
  gains: F(SECONDS.gains),
  dash: F(SECONDS.dash),
  cta: F(SECONDS.cta),
};

export const STORIES_TOTAL =
  STORIES.hook + STORIES.loss + STORIES.how + STORIES.gains + STORIES.dash + STORIES.cta;
