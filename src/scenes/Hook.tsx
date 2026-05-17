import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { NavyBG, useCountUp, GradText, Rise } from '../components';
import { C, SCRIPT } from '../theme';

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const n = useCountUp(SCRIPT.shownConversions, 12, 46);
  const phase2 = frame > 92;
  const strike = interpolate(frame, [92, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <NavyBG>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 80,
        }}
      >
        <Rise>
          <div
            style={{
              fontFamily: 'var(--body)',
              fontWeight: 700,
              letterSpacing: '.22em',
              color: C.amber,
              fontSize: 20,
              textTransform: 'uppercase',
              marginBottom: 28,
            }}
          >
            O relatório da sua Meta
          </div>
        </Rise>

        <div style={{ position: 'relative' }}>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              fontSize: 150,
              color: phase2 ? 'rgba(183,188,201,.55)' : '#fff',
              lineHeight: 1,
            }}
          >
            {phase2 ? SCRIPT.shownConversions : n}
          </div>
          <div
            style={{
              position: 'absolute',
              top: '52%',
              left: 0,
              right: 0,
              height: 6,
              background: C.coral,
              transform: `scaleX(${strike})`,
              transformOrigin: 'left',
            }}
          />
        </div>
        <div style={{ color: '#9aa3ba', fontSize: 22, marginTop: 8 }}>
          conversões atribuídas no gerenciador
        </div>

        {phase2 && (
          <Rise delay={94} style={{ marginTop: 40 }}>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 64 }}>
              <GradText>{SCRIPT.realSales} vendas reais.</GradText>
            </div>
            <div
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 800,
                color: '#fff',
                fontSize: 40,
                marginTop: 18,
              }}
            >
              Esse não é o número que você vendeu.
            </div>
          </Rise>
        )}
      </AbsoluteFill>
    </NavyBG>
  );
};
