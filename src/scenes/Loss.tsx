import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { NavyBG, useCountUp, GradText, Rise } from '../components';
import { C, SCRIPT } from '../theme';

const Stat: React.FC<{ label: string; value: number; good?: boolean }> = ({
  label,
  value,
  good,
}) => (
  <div
    style={{
      flex: 1,
      borderRadius: 22,
      padding: '42px 40px',
      background: good ? C.navy : 'rgba(255,255,255,.04)',
      border: `1px solid ${good ? C.navy : 'rgba(255,255,255,.10)'}`,
    }}
  >
    <div
      style={{
        fontFamily: 'var(--body)',
        fontSize: 16,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        color: good ? C.teal : C.gray,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: 'var(--display)',
        fontWeight: 800,
        fontSize: 110,
        lineHeight: 1.1,
        color: good ? undefined : '#b7bcc9',
      }}
    >
      {good ? <GradText>{value}</GradText> : value}
    </div>
  </div>
);

export const Loss: React.FC = () => {
  const shown = useCountUp(SCRIPT.shownConversions, 8, 40);
  const real = useCountUp(SCRIPT.realSales, 8, 40);
  const pct = useCountUp(SCRIPT.hiddenPct, 70, 36);
  const frame = useCurrentFrame();

  return (
    <NavyBG>
      <AbsoluteFill style={{ justifyContent: 'center', padding: '90px 120px' }}>
        <Rise>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              color: '#fff',
              fontSize: 46,
              textAlign: 'center',
              marginBottom: 44,
            }}
          >
            O relatório não é o que você vendeu.
          </div>
        </Rise>
        <div style={{ display: 'flex', gap: 24 }}>
          <Stat label="O que a Meta mostra" value={shown} />
          <Stat label="O que você vendeu" value={real} good />
        </div>
        {frame > 68 && (
          <Rise delay={70} style={{ textAlign: 'center', marginTop: 46 }}>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 64 }}>
              <GradText>~{pct}% das vendas somem</GradText>
            </div>
            <div style={{ color: C.textDim, fontSize: 24, marginTop: 12 }}>
              do seu relatório — e o algoritmo para de otimizar pra elas.
            </div>
          </Rise>
        )}
      </AbsoluteFill>
    </NavyBG>
  );
};
