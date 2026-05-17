# Roteiro — Vídeo de apresentação Usina Tracking

Sem narração. O **texto na tela é a mensagem** (todo mundo vê sem som). Ritmo
rápido, identidade da LP (navy/coral/âmbar/teal, Manrope/Inter, a linha de
atribuição animada). 30 fps.

Duas versões, mesmas cenas/tokens:
- **Main 16:9** — 1920×1080, ~78s (2340 frames)
- **Short 9:16** — 1080×1920, ~18s (540 frames) — cortes mais fortes p/ Reels/anúncio

## Main 16:9 (cena · tempo · o que aparece)

**1. Gancho — 0:00–0:07 (0–210)**
Fundo navy + grão. Sobe: “O relatório da sua Meta” → número conta até **118**
(“conversões atribuídas”). Risco/glitch → vira **173 vendas reais**.
Linha-chave: **“Esse não é o número que você vendeu.”**

**2. A perda invisível — 0:07–0:20 (210–600)**
Dois blocos entram: *O que a Meta mostra* `118` × *O que você vendeu* `173`
(count-up). Estoura o número grande **~32%** (gradiente) +
“das vendas somem do relatório — e o algoritmo para de otimizar pra elas.”

**3. Como funciona (linha de atribuição) — 0:20–0:42 (600–1260)**
A linha-assinatura se desenhando, 4 nós acendendo em sequência:
`Clique no anúncio` → `Marca de 400 dias · resiste a iPhone e bloqueador` →
`Vira lead / venda` → `Volta pro relatório (Meta · Google · GA4)`.
Pulso percorrendo a linha. Selo “server-side”.

**4. O que você ganha — 0:42–1:00 (1260–1800)**
4 cards entram em sequência (texto grande de resultado + 1 linha de mecanismo):
- Mais lucro com a mesma verba
- Custo por venda menor — e real
- Campanhas que se otimizam sozinhas
- Escala com segurança, não com fé

**5. O dashboard — 1:00–1:08 (1800–2040)**
Mock animado: KPIs contando (Faturamento, Vendas, Custo/venda, ROAS),
barras crescendo, chips “de onde vêm as vendas”. Marca “seu painel, sua marca”.

**6. Prova + CTA — 1:08–1:18 (2040–2340)**
Selo Kommo Partner + “Grupo Vidal · Chaves Imobiliária”. Logo Usina.
CTA forte: **“20 minutos. Você sai sabendo o que está perdendo.”**
`lp.usinadotempo.com.br` + barra de gradiente final.

## Short 9:16 (~18s / 540)

- 0–4s: Gancho (118 → 173 · “não é o que você vendeu”)
- 4–8s: **32% somem** + “o algoritmo para de otimizar”
- 8–13s: linha de atribuição (versão curta, 3 nós)
- 13–18s: 1 ganho (“mais lucro na mesma verba”) + CTA + URL

## Trilha (opcional)
Coloque um `public/track.mp3` (instrumental, livre de direitos). O componente
toca se o arquivo existir; sem ele, o vídeo renderiza só com legendas/motion.

## Como trocar números/cliente
Os valores (118, 173, 32%, KPIs, prova social) ficam em `src/theme.ts`
(`SCRIPT`). Trocar lá re-renderiza com outro caso.
