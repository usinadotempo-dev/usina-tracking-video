import React from 'react';
import { AbsoluteFill, Series, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { FONT, C, HAS_TRACK, HAS_VOICE, SCRIPT } from './theme';
import { NavyBG, useCountUp, GradText, Rise, AttributionFlow, Wordmark, GradBar } from './components';

const Pad: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 70 }}
  >
    {children}
  </AbsoluteFill>
);

const HookV: React.FC = () => {
  const frame = useCurrentFrame();
  const n = useCountUp(SCRIPT.shownConversions, 8, 38);
  const p2 = frame > 70;
  const strike = interpolate(frame, [70, 86], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <NavyBG>
      <Pad>
        <div style={{ color: C.amber, fontWeight: 700, letterSpacing: '.2em', fontSize: 26, textTransform: 'uppercase', marginBottom: 30 }}>
          O relatório da Meta
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 200, color: p2 ? 'rgba(183,188,201,.5)' : '#fff', lineHeight: 1 }}>
            {p2 ? SCRIPT.shownConversions : n}
          </div>
          <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: 8, background: C.coral, transform: `scaleX(${strike})`, transformOrigin: 'left' }} />
        </div>
        {p2 && (
          <Rise delay={72} style={{ marginTop: 40 }}>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 84 }}>
              <GradText>{SCRIPT.realSales} vendas reais</GradText>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, color: '#fff', fontSize: 52, marginTop: 20 }}>
              Não é o que você vendeu.
            </div>
          </Rise>
        )}
      </Pad>
    </NavyBG>
  );
};

const LossV: React.FC = () => {
  const pct = useCountUp(SCRIPT.hiddenPct, 8, 40);
  return (
    <NavyBG>
      <Pad>
        <Rise>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 130 }}>
            <GradText>~{pct}%</GradText>
          </div>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 800, color: '#fff', fontSize: 56, marginTop: 16 }}>
            das vendas somem do relatório
          </div>
          <div style={{ color: C.textDim, fontSize: 30, marginTop: 22, maxWidth: 820 }}>
            e o algoritmo para de otimizar pra elas.
          </div>
        </Rise>
      </Pad>
    </NavyBG>
  );
};

const AttribV: React.FC = () => (
  <NavyBG>
    <AbsoluteFill style={{ justifyContent: 'center', padding: 80 }}>
      <Rise>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 800, color: '#fff', fontSize: 52, marginBottom: 40 }}>
          A gente recupera. E devolve.
        </div>
      </Rise>
      <AttributionFlow
        startFrame={20}
        perNode={42}
        nodes={[
          { tag: '1', title: 'Clicou no anúncio', sub: 'origem registrada' },
          { tag: '2', title: 'Marca de 400 dias', sub: 'resiste a iPhone/bloqueador' },
          { tag: '3', title: 'Volta pro relatório', sub: 'Meta · Google · GA4' },
        ]}
      />
    </AbsoluteFill>
  </NavyBG>
);

const CTAV: React.FC = () => (
  <NavyBG>
    <GradBar style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
    <Pad>
      <Rise>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 800, color: '#fff', fontSize: 84, lineHeight: 1.1 }}>
          20 min. Você sai sabendo <GradText>o que perde hoje</GradText>.
        </div>
      </Rise>
      <Rise delay={16} style={{ marginTop: 44 }}>
        <div style={{ display: 'inline-block', background: C.coral, color: '#fff', fontFamily: 'var(--display)', fontWeight: 800, fontSize: 40, padding: '24px 50px', borderRadius: 18 }}>
          Agendar apresentação →
        </div>
        <div style={{ color: C.textDim, fontSize: 34, marginTop: 28 }}>{SCRIPT.url}</div>
      </Rise>
      <div style={{ position: 'absolute', bottom: 70 }}>
        <Rise delay={26}><Wordmark on="dark" /></Rise>
      </div>
    </Pad>
    <GradBar style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
  </NavyBG>
);

export const Short: React.FC = () => (
  <AbsoluteFill
    style={{
      fontFamily: FONT.body,
      background: '#16213a',
      ...({ '--display': FONT.display, '--body': FONT.body } as React.CSSProperties),
    }}
  >
    {HAS_TRACK && <Audio src={staticFile('track.mp3')} volume={0.35} />}
    {HAS_VOICE && <Audio src={staticFile('narracao.mp3')} />}
    <Series>
      <Series.Sequence durationInFrames={130}><HookV /></Series.Sequence>
      <Series.Sequence durationInFrames={130}><LossV /></Series.Sequence>
      <Series.Sequence durationInFrames={160}><AttribV /></Series.Sequence>
      <Series.Sequence durationInFrames={120}><CTAV /></Series.Sequence>
    </Series>
  </AbsoluteFill>
);
