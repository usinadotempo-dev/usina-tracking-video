# Guia da equipe — como criar vídeos do Usina Tracking

Este guia ensina o **pipeline padrão** (Remotion) e **outras formas** de
montar criativos. Vale pra qualquer pessoa do time, mesmo sem ser dev.

---

## 0. Regras de marca (valem pra TODO vídeo)

- **Cores:** navy `#293556`/`#1f2d4a`/`#16213a`, acentos coral `#dc4a30`,
  âmbar `#f5a82a`, teal `#7fc7b8`. Gradiente coral→âmbar→teal **só em
  destaque** (nunca no fundo inteiro nem em texto longo).
- **Fontes:** Manrope (títulos) + Inter (corpo).
- **Logo:** versão branca sobre fundo escuro; nunca distorcer.
- **Legenda SEMPRE** (90% vê sem som). O texto na tela é a mensagem.
- **Formato:** 9:16 (Reels/Stories) e 16:9 (YouTube/site). Quadrado 1:1 só se pedirem.
- **CTA + URL com UTM padrão** no final (ver seção UTMs).
- **Tom:** direto, de gestor pra gestor. Sem “propaganda”.

---

## 1. Pipeline PADRÃO — Remotion (recomendado p/ explicativo)

Sem filmagem; visual gerado por código, já no estilo da marca.

1. **Roteiro/narração:** use `ROTEIRO.md` e `ROTEIRO_NARRACAO.md` (texto
   por cena, cronometrado).
2. **Gerar a narração:** app do Google AI Studio → escolher tom de voz →
   exportar `narracao.mp3`.
3. **Trilha:** baixar uma música livre (ver “bancos” na seção 3) →
   `track.mp3`.
4. **Passada única (com áudio + movimento, SEM CapCut):**
   - Copiar `narracao.mp3` e `track.mp3` para a pasta `public/`.
   - Em `src/theme.ts`: `HAS_VOICE = true` e `HAS_TRACK = true`.
   - Conferir a sincronia em `src/timing.ts` (segundos por bloco). Se a
     narração tiver outra duração, ajustar os segundos lá.
   - Renderizar:
     ```cmd
     cd /d "C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Claude Pessoal\usina-tracking-video"
     set "PATH=C:\Users\vsousaesilva\OneDrive - Justica Federal no Ceara\Área de Trabalho\Portatil\node-v24.14.1-win-x64;%PATH%"
     npm run render:stories
     ```
   - Saída: `out\usina-tracking-stories.mp4` (9:16) — pronto pra postar.
   - Outros formatos: `npm run render` (16:9), `npm run render:short` (teaser 18s).
5. **(Opcional) Polimento no CapCut:** só se quiser ajuste fino manual.

> **Regra de ouro do áudio:** se em algum momento você jogar um MP4
> externo *de volta* no Remotion pra ganhar movimento, esse render sai
> **MUDO** — o áudio tem que ser reanexado por último no CapCut. Por isso
> preferimos a passada única acima (áudio entra no próprio render).

---

## 2. Outras formas de montar o vídeo

Escolha conforme o objetivo. Todas seguem as regras de marca da seção 0.

### A) Vídeo gravado por alguém da equipe (talking head / depoimento)
- Grave **vertical (9:16)**, boa luz (janela na frente), áudio limpo
  (fone com microfone já ajuda muito), fundo neutro.
- Fale curto e direto (gancho nos 3 primeiros segundos).
- Entrega: mande o arquivo bruto. A gente encaixa em uma moldura da marca
  no Remotion (legendas, lower-third com nome/cargo, abertura/fechamento
  com logo) **ou** corta no CapCut + bumper Remotion no início/fim.
- Sempre **legendar** a fala.

### B) Imagens das telas da aplicação (screenshots)
- Capture em **alta resolução** (tela cheia, zoom 100%, sem barra de
  tradução do navegador). Dashboard, LP, “de onde vêm as vendas”, etc.
- Bom pra destacar 1 recurso por vez. A gente importa no Remotion com
  leve **zoom/Ken Burns** + destaque (seta/realce) + legenda.
- Cuidado: **borre dados sensíveis de cliente** (e-mails, nomes reais)
  ou use uma conta de demonstração.

### C) Vídeo das telas (screen recording / demo real)
- Grave com **OBS** ou **Xbox Game Bar** (Win+G) em 1080p, 30fps.
- Mostre o fluxo real (ex.: dashboard atualizando, agendamento). Cortes
  curtos — ninguém aguenta 30s de tela parada.
- A gente acelera trechos, dá zoom nos KPIs e põe legenda/locução por
  cima. **Lembre da regra de ouro:** o áudio do clipe se perde na
  passada do Remotion → narração entra depois.
- Conta de **demonstração** sempre que possível (privacidade).

### D) Banco de vídeos públicos (b-roll de stock)
- Use **gratuitos e com licença livre**: Pexels Video, Pixabay,
  Mixkit, Coverr. (Confirme a licença de cada clipe; alguns pedem
  crédito — anote.)
- Use como **pano de fundo** (ex.: pessoa no celular, gráfico subindo)
  com overlay navy + gradiente da marca por cima, pra não fugir da
  identidade.
- Não usar clipe com marca/logo de terceiros visível.

### E) Outras (defina conforme a campanha)
- **Motion 100% Remotion** (o padrão da seção 1) — explicativo, números,
  a “linha de atribuição”. Mais consistente e rápido de iterar.
- **Depoimento de cliente real** — ouro de prova social. Exige
  **autorização por escrito** do cliente pra usar imagem/voz/nome.
- **Recorte de anúncio/criativo que performou** — reaproveitar o que já
  converteu.
- **Carrossel → vídeo** — transformar um carrossel que foi bem num vídeo
  curto animado.
- **IA (imagem/vídeo gerados)** — pode usar como b-roll ilustrativo, mas
  **nunca** pra simular resultado/print de cliente; marque como
  ilustração quando fizer sentido.

> Combinação é o normal: ex. abertura motion Remotion → demo de tela →
> 1 depoimento → fechamento CTA Remotion.

---

## 3. Bancos de mídia livre (rápido)
- **Vídeo:** pexels.com/videos · pixabay.com/videos · mixkit.co · coverr.co
- **Música:** mixkit.co/free-stock-music · pixabay.com/music · YouTube
  Audio Library. Sempre verificar licença/atribuição.

---

## 4. UTMs (obrigatório no link do vídeo)

Mantenha SEMPRE o mesmo padrão (não invente variações soltas):

| Onde | Link |
|---|---|
| Bio fixa do Instagram | `https://lp.usinadotempo.com.br/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Reels do vídeo (orgânico) | `...&utm_source=instagram&utm_medium=social&utm_campaign=reels-apresentacao` |
| Stories (sticker de link) | `...&utm_campaign=reels-apresentacao&utm_content=stories` |
| Anúncio pago | `utm_medium=paid_social` + `utm_campaign=<nome-da-campanha>` |

Reels não tem link clicável no vídeo → o link vai na **bio** (ou sticker
no Stories). Se usar encurtador, ele precisa **preservar a query string**.

---

## 5. Checklist antes de publicar
- [ ] Tem legenda em tudo (vê sem som e entende)?
- [ ] Gancho forte nos primeiros 3 segundos?
- [ ] Cores/fonte/logo da marca corretos? Gradiente só em destaque?
- [ ] CTA claro + URL com UTM padrão?
- [ ] Formato certo (9:16 reels/stories, 16:9 site/YouTube)?
- [ ] Sem dado real de cliente exposto (usar demo ou borrar)?
- [ ] Áudio: narração nítida, trilha baixa, sem estourar no fim?
- [ ] Duração adequada (Stories ≤ 60s; Reels 15–60s; teaser ~15s)?

---

## 6. Onde pedir ajuste
Texto/números/prova/KPIs/URL → `src/theme.ts` (`SCRIPT`).
Tempo das cenas → `src/timing.ts`.
Movimento (zoom/fade) → `src/Stories.tsx`.
Roteiro/narração → `ROTEIRO.md` / `ROTEIRO_NARRACAO.md`.
Fluxo completo → `PIPELINE.md`.
Dúvida que não está aqui: fala com quem cuida do projeto de vídeo.
