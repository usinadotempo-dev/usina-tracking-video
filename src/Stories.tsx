import React from 'react';
import {
  AbsoluteFill,
  Series,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { FONT, C, GRAD, HAS_TRACK, HAS_VOICE, EXT_AUDIO, SCRIPT } from './theme';
import { STORIES } from './timing';
import {
  NavyBG,
  LightBG,
  useCountUp,
  GradText,
  Rise,
  AttributionFlow,
  Wordmark,
  GradBar,
  KenBurns,
  SceneFade,
} from './components';

const Pad: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <AbsoluteFill
    style={{
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 80,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// 1 — Hook
const HookV: React.FC = () => {
  const frame = useCurrentFrame();
  const n = useCountUp(SCRIPT.shownConversions, 10, 44);
  const p2 = frame > 80;
  const strike = interpolate(frame, [80, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <NavyBG>
      <Pad>
        <div
          style={{
            color: C.amber,
            fontWeight: 700,
            letterSpacing: '.2em',
            fontSize: 28,
            textTransform: 'uppercase',
            marginBottom: 34,
          }}
        >
          O relatório da Meta
        </div>
        <div style={{ position: 'relative' }}>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              fontSize: 210,
              color: p2 ? 'rgba(183,188,201,.5)' : '#fff',
              lineHeight: 1,
            }}
          >
            {p2 ? SCRIPT.shownConversions : n}
          </div>
          <div
            style={{
              position: 'absolute',
              top: '52%',
              left: 0,
              right: 0,
              height: 9,
              background: C.coral,
              transform: `scaleX(${strike})`,
              transformOrigin: 'left',
            }}
          />
        </div>
        {p2 && (
          <Rise delay={82} style={{ marginTop: 44 }}>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 96 }}>
              <GradText>{SCRIPT.realSales} vendas reais</GradText>
            </div>
            <div
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 800,
                color: '#fff',
                fontSize: 56,
                marginTop: 22,
              }}
            >
              Não é o que você vendeu.
            </div>
          </Rise>
        )}
      </Pad>
    </NavyBG>
  );
};

// 2 — A perda
const LossV: React.FC = () => {
  const pct = useCountUp(SCRIPT.hiddenPct, 10, 44);
  return (
    <NavyBG>
      <Pad>
        <Rise>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 150 }}>
            <GradText>~{pct}%</GradText>
          </div>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              color: '#fff',
              fontSize: 60,
              marginTop: 18,
            }}
          >
            das vendas somem do relatório
          </div>
          <div style={{ color: C.textDim, fontSize: 32, marginTop: 26, maxWidth: 860 }}>
            iPhone, navegador, adblock — e o algoritmo para de otimizar pra elas.
          </div>
        </Rise>
      </Pad>
    </NavyBG>
  );
};

// 3 — Como funciona
const AttribV: React.FC = () => (
  <NavyBG>
    <AbsoluteFill style={{ justifyContent: 'center', padding: 90 }}>
      <Rise>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: '#fff',
            fontSize: 56,
            marginBottom: 44,
          }}
        >
          A gente recupera. <GradText>E devolve.</GradText>
        </div>
      </Rise>
      <AttributionFlow
        startFrame={30}
        perNode={72}
        nodes={[
          { tag: '1', title: 'Clicou no anúncio', sub: 'origem registrada' },
          { tag: '2', title: 'Marca de 400 dias', sub: 'resiste a iPhone e bloqueador' },
          { tag: '3', title: 'Vira lead ou venda', sub: 'origem salva no seu sistema' },
          { tag: '4', title: 'Volta pro relatório', sub: 'server-side · Meta · Google · GA4' },
        ]}
      />
    </AbsoluteFill>
  </NavyBG>
);

// 4 — O que você ganha
const GainsV: React.FC = () => (
  <LightBG>
    <AbsoluteFill style={{ justifyContent: 'center', padding: 80 }}>
      <Rise>
        <div
          style={{
            fontFamily: 'var(--body)',
            fontWeight: 700,
            letterSpacing: '.2em',
            textTransform: 'uppercase',
            color: C.coral,
            fontSize: 24,
            marginBottom: 14,
          }}
        >
          O que você ganha
        </div>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: C.navy,
            fontSize: 54,
            marginBottom: 40,
          }}
        >
          Mais dinheiro com a verba que <GradText>você já gasta</GradText>.
        </div>
      </Rise>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {SCRIPT.gains.map((g, i) => (
          <Rise key={i} delay={24 + i * 30}>
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: '28px 32px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 5,
                  background: GRAD,
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 800,
                  color: C.navy,
                  fontSize: 34,
                  marginBottom: 8,
                }}
              >
                {g.t}
              </div>
              <div style={{ color: '#5b6175', fontSize: 24, lineHeight: 1.45 }}>{g.m}</div>
            </div>
          </Rise>
        ))}
      </div>
    </AbsoluteFill>
  </LightBG>
);

// 5 — Dashboard
const DashV: React.FC = () => {
  const frame = useCurrentFrame();
  const hs = [40, 64, 50, 82, 58, 95, 72, 100];
  return (
    <LightBG>
      <Pad>
        <Rise>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              color: C.navy,
              fontSize: 50,
              marginBottom: 34,
            }}
          >
            Tudo num painel só — sua marca.
          </div>
        </Rise>
        <Rise delay={10}>
          <div
            style={{
              width: 900,
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 24,
              padding: 36,
              boxShadow: '0 24px 60px rgba(22,33,58,.16)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              {SCRIPT.kpis.map((kpi, i) => (
                <Rise key={i} delay={16 + i * 8}>
                  <div
                    style={{
                      background: C.bg,
                      border: `1px solid ${C.border}`,
                      borderRadius: 16,
                      padding: 26,
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        letterSpacing: '.08em',
                        textTransform: 'uppercase',
                        color: C.gray,
                      }}
                    >
                      {kpi.k}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--display)',
                        fontWeight: 800,
                        fontSize: 52,
                        color: C.navy,
                        marginTop: 6,
                      }}
                    >
                      {kpi.v}
                    </div>
                    <div
                      style={{ fontSize: 18, color: C.teal, marginTop: 4, fontWeight: 600 }}
                    >
                      {kpi.d}
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 12,
                height: 130,
                marginTop: 24,
              }}
            >
              {hs.map((h, i) => {
                const g = interpolate(frame, [24 + i * 4, 56 + i * 4], [0, h], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${g}%`,
                      background: GRAD,
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </Rise>
      </Pad>
    </LightBG>
  );
};

// 6 — CTA
const CTAV: React.FC = () => (
  <NavyBG>
    <GradBar style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
    <Pad>
      <Rise>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: '#fff',
            fontSize: 88,
            lineHeight: 1.1,
          }}
        >
          20 minutos. Você sai sabendo <GradText>o que perde hoje</GradText>.
        </div>
      </Rise>
      <Rise delay={18} style={{ marginTop: 48 }}>
        <div
          style={{
            display: 'inline-block',
            background: C.coral,
            color: '#fff',
            fontFamily: 'var(--display)',
            fontWeight: 800,
            fontSize: 42,
            padding: '26px 54px',
            borderRadius: 18,
            boxShadow: '0 16px 40px rgba(220,74,48,.4)',
          }}
        >
          Agendar apresentação →
        </div>
        <div style={{ color: C.textDim, fontSize: 36, marginTop: 30 }}>{SCRIPT.url}</div>
      </Rise>
      <div style={{ position: 'absolute', bottom: 90 }}>
        <Rise delay={30}>
          <Wordmark on="dark" />
        </Rise>
      </div>
    </Pad>
    <GradBar style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
  </NavyBG>
);

export const Stories: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  // Trilha: volume baixo + fade-in/out (não atropela a narração nem corta seco).
  const trackVol = (f: number) =>
    interpolate(
      f,
      [0, 24, durationInFrames - 40, durationInFrames],
      [0, 0.14, 0.14, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  return (
  <AbsoluteFill
    style={{
      fontFamily: FONT.body,
      background: '#16213a',
      ...({ '--display': FONT.display, '--body': FONT.body } as React.CSSProperties),
    }}
  >
    {/* PASSADA ÚNICA: narração (voz cheia) + trilha (baixa, com fade).
        Coloque public/narracao.mp3 e public/track.mp3 e ligue HAS_VOICE
        e HAS_TRACK em src/theme.ts → render sai com áudio + movimento,
        sem precisar do CapCut. EXT_AUDIO é alternativa (1 arquivo já mixado). */}
    {HAS_TRACK && <Audio src={staticFile('track.mp3')} volume={trackVol} />}
    {HAS_VOICE && <Audio src={staticFile('narracao.mp3')} volume={1} />}
    {EXT_AUDIO && <Audio src={staticFile('audio.mp3')} volume={1} />}
    <Series>
      <Series.Sequence durationInFrames={STORIES.hook}>
        <SceneFade><KenBurns dir="in" from={1.03} to={1.08}><HookV /></KenBurns></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={STORIES.loss}>
        <SceneFade><KenBurns dir="out" from={1.03} to={1.08}><LossV /></KenBurns></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={STORIES.how}>
        <SceneFade><KenBurns dir="in" from={1.02} to={1.05}><AttribV /></KenBurns></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={STORIES.gains}>
        <SceneFade><KenBurns dir="in" from={1.02} to={1.05}><GainsV /></KenBurns></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={STORIES.dash}>
        <SceneFade><KenBurns dir="out" from={1.02} to={1.05}><DashV /></KenBurns></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={STORIES.cta}>
        <SceneFade outF={4}><KenBurns dir="in" from={1.03} to={1.08}><CTAV /></KenBurns></SceneFade>
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
  );
};
