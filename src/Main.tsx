import React from 'react';
import { AbsoluteFill, Series, Audio, staticFile } from 'remotion';
import { FONT, HAS_TRACK, HAS_VOICE } from './theme';
import { Hook } from './scenes/Hook';
import { Loss } from './scenes/Loss';
import { Attribution } from './scenes/Attribution';
import { Gains } from './scenes/Gains';
import { Dashboard } from './scenes/Dashboard';
import { ProofCTA } from './scenes/ProofCTA';

export const Main: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT.body,
        background: '#16213a',
        // expõe as fontes da marca p/ os componentes (var(--display)/var(--body))
        ...({ '--display': FONT.display, '--body': FONT.body } as React.CSSProperties),
      }}
    >
      {HAS_TRACK && <Audio src={staticFile('track.mp3')} volume={0.35} />}
      {HAS_VOICE && <Audio src={staticFile('narracao.mp3')} />}
      <Series>
        <Series.Sequence durationInFrames={210}>
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Loss />
        </Series.Sequence>
        <Series.Sequence durationInFrames={660}>
          <Attribution />
        </Series.Sequence>
        <Series.Sequence durationInFrames={540}>
          <Gains />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Dashboard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={300}>
          <ProofCTA />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
