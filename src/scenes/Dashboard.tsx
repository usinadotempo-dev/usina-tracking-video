import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from 'remotion';
import { LightBG, Rise } from '../components';
import { C, GRAD, SCRIPT } from '../theme';

const Bars: React.FC = () => {
  const frame = useCurrentFrame();
  const hs = [38, 60, 45, 78, 55, 90, 70, 100, 64, 82];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 90 }}>
      {hs.map((h, i) => {
        const g = interpolate(frame, [20 + i * 3, 50 + i * 3], [0, h], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${g}%`,
              background: GRAD,
              borderRadius: '5px 5px 0 0',
              opacity: 0.9,
            }}
          />
        );
      })}
    </div>
  );
};

export const Dashboard: React.FC = () => {
  return (
    <LightBG>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 90 }}>
        <Rise>
          <div
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 800,
              color: C.navy,
              fontSize: 42,
              textAlign: 'center',
              marginBottom: 34,
            }}
          >
            Tudo num painel só — com a sua marca.
          </div>
        </Rise>
        <Rise delay={10}>
          <div
            style={{
              width: 1180,
              maxWidth: '90vw',
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 22,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(22,33,58,.16)',
            }}
          >
            <div
              style={{
                background: C.navy2,
                padding: '14px 22px',
                display: 'flex',
                gap: 8,
              }}
            >
              {[C.coral, C.amber, C.teal].map((c) => (
                <div
                  key={c}
                  style={{ width: 12, height: 12, borderRadius: 6, background: c }}
                />
              ))}
            </div>
            <div style={{ padding: 28, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
              {SCRIPT.kpis.map((kpi, i) => (
                <Rise key={i} delay={16 + i * 8}>
                  <div
                    style={{
                      background: C.bg,
                      border: `1px solid ${C.border}`,
                      borderRadius: 14,
                      padding: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        letterSpacing: '.1em',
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
                        fontSize: 34,
                        color: C.navy,
                        marginTop: 6,
                      }}
                    >
                      {kpi.v}
                    </div>
                    <div style={{ fontSize: 13, color: C.teal, marginTop: 4, fontWeight: 600 }}>
                      {kpi.d}
                    </div>
                  </div>
                </Rise>
              ))}
              <div style={{ gridColumn: 'span 4' }}>
                <div
                  style={{
                    fontSize: 13,
                    letterSpacing: '.1em',
                    textTransform: 'uppercase',
                    color: C.gray,
                    marginBottom: 12,
                  }}
                >
                  Vendas por dia
                </div>
                <Bars />
              </div>
            </div>
          </div>
        </Rise>
      </AbsoluteFill>
    </LightBG>
  );
};
