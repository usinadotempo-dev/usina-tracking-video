import React from 'react';
import { AbsoluteFill } from 'remotion';
import { NavyBG, Rise, GradText, Wordmark, GradBar } from '../components';
import { C, SCRIPT } from '../theme';

export const ProofCTA: React.FC = () => (
  <NavyBG>
    <GradBar style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 90,
      }}
    >
      <Rise>
        <div
          style={{
            display: 'flex',
            gap: 14,
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9aa3ba',
            fontSize: 20,
            marginBottom: 30,
          }}
        >
          <span
            style={{
              background: '#fff',
              color: C.navy3,
              fontWeight: 800,
              fontSize: 15,
              padding: '7px 14px',
              borderRadius: 8,
            }}
          >
            Kommo Partner
          </span>
          <span>·</span>
          <span>{SCRIPT.proof.join('  ·  ')}</span>
        </div>
      </Rise>

      <Rise delay={14}>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: '#fff',
            fontSize: 76,
            lineHeight: 1.1,
            maxWidth: 1100,
          }}
        >
          20 minutos. Você sai sabendo <GradText>o que está perdendo</GradText>.
        </div>
      </Rise>

      <Rise delay={30} style={{ marginTop: 38 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            background: C.coral,
            color: '#fff',
            fontFamily: 'var(--display)',
            fontWeight: 800,
            fontSize: 30,
            padding: '20px 40px',
            borderRadius: 16,
            boxShadow: '0 16px 40px rgba(220,74,48,.4)',
          }}
        >
          Agendar apresentação →
        </div>
        <div style={{ color: C.textDim, fontSize: 26, marginTop: 24, letterSpacing: '.04em' }}>
          {SCRIPT.url}
        </div>
      </Rise>

      <div style={{ position: 'absolute', bottom: 56 }}>
        <Rise delay={40}>
          <Wordmark on="dark" />
        </Rise>
      </div>
    </AbsoluteFill>
    <GradBar style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
  </NavyBG>
);
