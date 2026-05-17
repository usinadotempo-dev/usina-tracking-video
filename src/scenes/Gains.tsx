import React from 'react';
import { AbsoluteFill } from 'remotion';
import { LightBG, Rise, GradText } from '../components';
import { C, GRAD, SCRIPT } from '../theme';

export const Gains: React.FC = () => (
  <LightBG>
    <AbsoluteFill style={{ justifyContent: 'center', padding: '80px 120px' }}>
      <Rise>
        <div
          style={{
            fontFamily: 'var(--body)',
            fontWeight: 700,
            letterSpacing: '.22em',
            textTransform: 'uppercase',
            color: C.coral,
            fontSize: 19,
            marginBottom: 12,
          }}
        >
          O que você ganha
        </div>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: C.navy,
            fontSize: 46,
            marginBottom: 44,
          }}
        >
          Mais dinheiro entrando com a verba que <GradText>você já gasta</GradText>.
        </div>
      </Rise>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
        }}
      >
        {SCRIPT.gains.map((g, i) => (
          <Rise key={i} delay={20 + i * 26}>
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: '30px 32px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(22,33,58,.06)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  background: GRAD,
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 800,
                  color: C.navy,
                  fontSize: 27,
                  marginBottom: 10,
                }}
              >
                {g.t}
              </div>
              <div style={{ color: '#5b6175', fontSize: 19, lineHeight: 1.5 }}>{g.m}</div>
            </div>
          </Rise>
        ))}
      </div>
    </AbsoluteFill>
  </LightBG>
);
