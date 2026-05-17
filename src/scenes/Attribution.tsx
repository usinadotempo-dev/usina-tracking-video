import React from 'react';
import { AbsoluteFill } from 'remotion';
import { NavyBG, AttributionFlow, Rise } from '../components';
import { C } from '../theme';

const NODES = [
  { tag: '1', title: 'Pessoa clica no anúncio', sub: 'registramos de onde ela veio' },
  {
    tag: '2',
    title: 'Marcamos por 400 dias',
    sub: 'não se perde no iPhone nem com bloqueador',
  },
  { tag: '3', title: 'Vira contato ou compra', sub: 'a origem fica salva no seu sistema' },
  {
    tag: '4',
    title: 'Volta pro relatório',
    sub: 'server-side → Meta · Google · GA4 (sem contar 2x)',
  },
];

export const Attribution: React.FC = () => (
  <NavyBG>
    <AbsoluteFill style={{ justifyContent: 'center', padding: '90px 140px' }}>
      <Rise>
        <div
          style={{
            fontFamily: 'var(--body)',
            fontWeight: 700,
            letterSpacing: '.22em',
            textTransform: 'uppercase',
            color: C.amber,
            fontSize: 19,
            marginBottom: 14,
          }}
        >
          Como funciona
        </div>
        <div
          style={{
            fontFamily: 'var(--display)',
            fontWeight: 800,
            color: '#fff',
            fontSize: 44,
            marginBottom: 46,
            maxWidth: 900,
          }}
        >
          A gente liga o clique do anúncio até a venda — e devolve.
        </div>
      </Rise>
      <AttributionFlow nodes={NODES} startFrame={26} perNode={70} />
    </AbsoluteFill>
  </NavyBG>
);
