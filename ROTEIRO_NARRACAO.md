# Narração — versão Stories (9:16, ~55s, composição `UsinaStories`)

Ritmo confortável pt-BR ≈ 2,4 palavras/seg. Cada bloco já está dentro do
tempo da cena (com folga pra respiro). Grave seguindo os tempos OU gere TTS
e ajuste a duração das cenas em `src/Stories.tsx` se sobrar/faltar.

| Cena | Tempo | Frames (30fps) | Narração | ~palavras |
|---|---|---|---|---|
| **Hook** | 0:00–0:05 | 0–150 | "A Meta diz que você fez cento e dezoito vendas. Você fez cento e setenta e três." | 16 |
| **A perda** | 0:05–0:14 | 150–420 | "Quase um terço das suas vendas some do relatório — bloqueio de iPhone, navegador, adblock. E o pior: o algoritmo para de otimizar pra elas." | 27 |
| **Como funciona** | 0:14–0:26 | 420–780 | "O Usina Tracking marca cada clique do anúncio, segura essa origem por quatrocentos dias e devolve a venda pro relatório no servidor — onde bloqueador nenhum alcança." | 30 |
| **O que você ganha** | 0:26–0:40 | 780–1200 | "Com o dado completo de volta, o algoritmo mira quem realmente compra. Você fatura mais com a mesma verba, derruba o custo por venda e escala sabendo o número real — não no escuro." | 36 |
| **O dashboard** | 0:40–0:47 | 1200–1410 | "Tudo num painel só, com a sua marca: faturamento, custo por venda, ROAS e de onde vem cada venda." | 19 |
| **CTA** | 0:47–0:55 | 1410–1650 | "Vinte minutos. Você sai sabendo exatamente o que está perdendo hoje — e o que dá pra recuperar ainda esse mês. Agende em lp ponto usina do tempo ponto com ponto br." | 31 |

**Total:** ~159 palavras / ~55s.

## Versão 16:9 (`UsinaMain`, ~78s) — mesma narração, mais respiro

Se for narrar o 16:9, use o MESMO texto acima distribuído nas cenas
(Hook 0–7 · Perda 7–20 · Como funciona 20–42 · Ganhos 42–60 · Dashboard
60–68 · CTA 68–78). Sobra tempo entre frases — fale mais pausado; não
precisa reescrever.

## Dicas de gravação
- Tom: direto, confiante, sem "narração de propaganda". Fala de gestor pra gestor.
- Pausa curta entre cenas (corte respira sozinho).
- Se usar TTS: voz pt-BR masculina/neutra, velocidade ~0.95–1.0, sem ênfase robótica.
- Salve como `public/narracao.mp3`; no `src/theme.ts` mude `HAS_VOICE` p/ `true`.
