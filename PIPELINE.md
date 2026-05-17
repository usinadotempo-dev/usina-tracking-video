# Pipeline de criação do vídeo — Usina Tracking

Fluxo **real** ponta a ponta (Remotion + ferramentas externas). Mantenha
esta ordem: a regra de ouro é **áudio entra por último, no CapCut**, porque
a passada de movimento no Remotion sai **sem áudio**.

## Ferramentas
- **Remotion** (este projeto) — gera o visual/motion (cenas, zoom, fades).
- **Google AI Studio** — app próprio do usuário que faz TTS: escolhe o tom
  de voz e exporta a narração em `.mp3`.
- **CapCut** — junção de áudio (narração + trilha) e edição final.

## Etapas

### 1. Roteiro + narração (texto)
- Roteiro das cenas: `ROTEIRO.md`.
- Texto da narração cronometrado por cena: `ROTEIRO_NARRACAO.md`
  (timestamps: Hook 0 · Perda 5 · Como funciona 18 · Ganhos 31 ·
  Dashboard 44 · CTA 51 · fim 1:03).

### 2. Gerar a narração (Google AI Studio — externo)
- Colar a transcrição de `ROTEIRO_NARRACAO.md` no app do usuário no
  Google AI Studio.
- Escolher o tom de voz → exportar **`narracao.mp3`**.

### 3. Render do visual base (Remotion)
```cmd
cd /d "C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Claude Pessoal\usina-tracking-video"
set "PATH=C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Portatil\node-v24.14.1-win-x64;%PATH%"
npm run render:stories
```
→ `out\usina-tracking-stories.mp4` (sem áudio — só motion). Composição
`UsinaStories`, 1080×1920, 1:03, sincronizada aos timestamps em
`src/timing.ts`.

### 4. Montagem de áudio (CapCut — externo)
- Importar `out\usina-tracking-stories.mp4` + `narracao.mp3`.
- Inserir a **trilha sonora** (música de fundo).
- Exportar o MP4 (já com narração + trilha).

### 5. Reforço de movimento (Remotion — externo→Remotion)
- O export do passo 4 tinha **pouco movimento** → voltar ao Remotion
  alimentando esse MP4 do CapCut como fonte (overlay/zoom/transições).
- ⚠️ **GOTCHA conhecido:** essa passada do Remotion renderiza **SEM
  áudio** (o áudio do MP4 do CapCut não é carregado no render). É
  esperado neste fluxo — não tente “consertar” aqui; o áudio volta no
  passo 6.

### 6. Edição final (CapCut — externo)
- Pegar o vídeo renderizado com os movimentos (mudo, do passo 5).
- Recolocar o **áudio já editado** no passo 4 (narração + trilha).
- Exportar → **vídeo final**.

## Regra de ouro
**O áudio (narração + trilha) é sempre anexado por último, no CapCut.**
Toda passada de Remotion que recebe um MP4 externo sai muda — então o
áudio definitivo só entra na edição final.

## Otimização possível (próximas versões)
Para evitar o vai-e-vem (passos 4→5→6), preferir um destes:
- **Tudo no Remotion:** já temos `Ken Burns`/`SceneFade` nas cenas e a
  flag `EXT_AUDIO` que toca `public/audio.mp3` (narração+trilha) dentro
  do render. Basta gerar a narração (passo 2), mixar a trilha num único
  `audio.mp3`, pôr em `public/`, `EXT_AUDIO=true` e
  `npm run render:stories` → sai **com áudio e com movimento** numa
  passada só. Elimina os passos 5 e 6.
- Se ainda usar CapCut para overlay sobre MP4 externo, assumir que volta
  mudo e já planejar o passo 6 (reatachar áudio).

## Onde mexer
- Texto/números/prova/KPIs/URL: `src/theme.ts` (`SCRIPT`).
- Sincronia das cenas (segundos por bloco): `src/timing.ts`.
- Movimento por cena (zoom/fade): `src/Stories.tsx` (`KenBurns`,
  `SceneFade`).
- Áudio único no render: `public/audio.mp3` + `EXT_AUDIO=true`.
