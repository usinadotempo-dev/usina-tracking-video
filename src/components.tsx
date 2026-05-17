import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { C, GRAD, GRAIN } from './theme';

// ---- fundo navy + grão (mesma atmosfera da LP) ----
export const NavyBG: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 700px at 80% -10%, rgba(245,168,42,.14), transparent 60%),
                   radial-gradient(900px 800px at 5% 110%, rgba(127,199,184,.12), transparent 55%),
                   linear-gradient(180deg, ${C.navy3} 0%, ${C.navy2} 60%, ${C.navy} 100%)`,
    }}
  >
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.5 }} />
    {children}
  </AbsoluteFill>
);

export const LightBG: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: C.bg }}>{children}</AbsoluteFill>
);

// ---- contador animado ----
export function useCountUp(to: number, startFrame: number, durFrames: number) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return Math.round(to * p);
}

// ---- entrada com fade + subida + leve mola ----
export const Rise: React.FC<{
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const op = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div style={{ ...style, opacity: op, transform: `translateY(${(1 - s) * 26}px)` }}>
      {children}
    </div>
  );
};

export const GradText: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <span
    style={{
      ...style,
      backgroundImage: GRAD,
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    }}
  >
    {children}
  </span>
);

// ---- marca geométrica da Usina (3 nós: coral / âmbar / teal) ----
export const Mark: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M20 46 L32 20 L44 46" stroke="rgba(255,255,255,.22)" strokeWidth="2" />
    <circle cx="44" cy="20" r="7" fill={C.coral} />
    <circle cx="32" cy="40" r="7" fill={C.amber} />
    <circle cx="20" cy="46" r="6" fill={C.teal} />
  </svg>
);

export const Wordmark: React.FC<{ on?: 'dark' | 'light' }> = ({ on = 'dark' }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
    <Mark size={44} />
    <div
      style={{
        fontFamily: 'var(--display)',
        fontWeight: 800,
        fontStyle: 'italic',
        fontSize: 26,
        letterSpacing: '-.02em',
        color: on === 'dark' ? '#fff' : C.navy,
      }}
    >
      USINA DO TEMPO
    </div>
  </div>
);

// ---- linha de atribuição assinada (nós acendendo + pulso percorrendo) ----
export const AttributionFlow: React.FC<{
  nodes: { tag: string; title: string; sub: string }[];
  startFrame?: number;
  perNode?: number;
}> = ({ nodes, startFrame = 0, perNode = 60 }) => {
  const frame = useCurrentFrame();
  const dotColors = [C.coral, C.amber, C.teal, '#9ad5c8'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {nodes.map((n, i) => {
        const appear = startFrame + i * perNode;
        const op = interpolate(frame, [appear, appear + 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const x = interpolate(frame, [appear, appear + 18], [-18, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        return (
          <React.Fragment key={i}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: op,
                transform: `translateX(${x}px)`,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  flex: 'none',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(255,255,255,.06)',
                  border: `1px solid ${dotColors[i % 4]}88`,
                  color: dotColors[i % 4],
                  fontFamily: 'var(--display)',
                  fontWeight: 800,
                  fontSize: 20,
                }}
              >
                {i + 1}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 800,
                    color: '#fff',
                    fontSize: 27,
                  }}
                >
                  {n.title}
                </div>
                <div style={{ color: '#9aa3ba', fontSize: 18, marginTop: 4 }}>{n.sub}</div>
              </div>
            </div>
            {i < nodes.length - 1 && (
              <Connector active={frame > appear + perNode * 0.4} index={i} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Connector: React.FC<{ active: boolean; index: number }> = ({ active }) => {
  const frame = useCurrentFrame();
  const h = 44;
  const grow = interpolate(active ? frame % 60 : 0, [0, 60], [0, h], {
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        width: 2,
        height: h,
        marginLeft: 28,
        background: 'rgba(255,255,255,.13)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {active && (
        <div
          style={{
            position: 'absolute',
            top: grow - 16,
            left: -1,
            width: 4,
            height: 16,
            background: `linear-gradient(180deg, transparent, ${C.amber}, transparent)`,
          }}
        />
      )}
    </div>
  );
};

// Fade suave de entrada/saída DENTRO da própria cena (transição sem
// sobreposição → tempo bate exatamente com a narração).
export const SceneFade: React.FC<{
  children: React.ReactNode;
  inF?: number;
  outF?: number;
}> = ({ children, inF = 12, outF = 14 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const op = interpolate(
    frame,
    [0, inF, durationInFrames - outF, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

// Ken Burns: zoom/drift lento sobre toda a duração da cena (mais "vida").
// `from`/`to` = escala; `dir` = sentido do leve deslocamento.
export const KenBurns: React.FC<{
  children: React.ReactNode;
  from?: number;
  to?: number;
  dir?: 'in' | 'out' | 'left' | 'right' | 'up';
  punchAt?: number; // frame opcional p/ um leve "punch-in"
}> = ({ children, from = 1.04, to = 1.1, dir = 'in', punchAt }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const base = interpolate(frame, [0, durationInFrames], dir === 'out' ? [to, from] : [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const punch =
    punchAt == null
      ? 0
      : interpolate(frame, [punchAt, punchAt + 10, punchAt + 26], [0, 0.05, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
  const scale = base + punch;
  const drift = interpolate(frame, [0, durationInFrames], [0, 26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tx = dir === 'left' ? -drift : dir === 'right' ? drift : 0;
  const ty = dir === 'up' ? -drift : 0;
  return (
    <AbsoluteFill
      style={{ transform: `scale(${scale}) translate(${tx}px, ${ty}px)`, transformOrigin: 'center' }}
    >
      {children}
    </AbsoluteFill>
  );
};

// barra de gradiente (assinatura visual)
export const GradBar: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ height: 6, background: GRAD, ...style }} />
);
