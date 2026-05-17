# Usina Tracking — vídeo de apresentação (Remotion)

Vídeo 100% programático, sem narração (legendas + motion), identidade da LP.
Roteiro em [`ROTEIRO.md`](./ROTEIRO.md).

Composições:
- **UsinaMain** — 1920×1080, ~78s (anúncio/site/e-mail)
- **UsinaShort** — 1080×1920, ~18s (Reels/Stories/anúncio vertical)

## Pré-requisito (máquina sem Node no PATH — usar o portátil)

Em **todos** os comandos abaixo, primeiro coloque o Node portátil no PATH
(cmd, na pasta do projeto):

```cmd
cd /d "C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Claude Pessoal\usina-tracking-video"
set "PATH=C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Portatil\node-v24.14.1-win-x64;%PATH%"
node --version
```

## 1. Instalar dependências (uma vez)

```cmd
npm install
```

> Primeira render baixa um Chromium Headless do Remotion (~150 MB) — precisa
> de internet nesse momento. Depois roda offline.

## 2. Pré-visualizar (studio interativo no navegador)

```cmd
npm run studio
```

Abre o Remotion Studio (localhost) — dá pra ver/editar cada cena, frame a
frame, e ajustar timing antes de renderizar.

## 3. Renderizar os MP4

```cmd
npm run render
```
→ gera `out/usina-tracking-16x9.mp4`

```cmd
npm run render:short
```
→ gera `out/usina-tracking-9x16.mp4`

## Personalizar

- **Números / textos / prova social / KPIs / URL:** tudo em
  [`src/theme.ts`](./src/theme.ts) no objeto `SCRIPT`. Trocou, re-renderiza.
- **Cores / fontes:** `src/theme.ts` (`C`, `FONT`) — já é a paleta da LP.
- **Música (opcional):** crie a pasta `public/`, coloque `public/track.mp3`
  (instrumental livre de direitos) e mude `HAS_TRACK` para `true` em
  `src/theme.ts`. Sem isso, renderiza só com legendas/motion.
- **Tempo das cenas:** durações (em frames, 30fps) em `src/Main.tsx` /
  `src/Short.tsx` (`Series.Sequence durationInFrames`).

## Estrutura

```
src/
  index.ts        registerRoot
  Root.tsx        compositions (Main 16:9, Short 9:16)
  theme.ts        marca + SCRIPT (dados editáveis) + fontes
  components.tsx   helpers (count-up, linha de atribuição, marca, etc.)
  Main.tsx        timeline 16:9
  Short.tsx       timeline 9:16 (vertical, condensada)
  scenes/         Hook · Loss · Attribution · Gains · Dashboard · ProofCTA
ROTEIRO.md        roteiro cena a cena
```

Não é deployado em lugar nenhum — é só o gerador do vídeo. Os MP4 em `out/`
você usa onde quiser (topo da LP, anúncio, follow-up, reunião).
