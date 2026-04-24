import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const ImpactEffects = ({hits}: {hits: number[]}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {hits.map((hitFrame, i) => {
        if (frame < hitFrame || frame > hitFrame + 15) return null;
        
        const opacity = interpolate(frame - hitFrame, [0, 5, 15], [0, 0.4, 0]);
        
        return (
          <AbsoluteFill
            key={i}
            style={{
              backgroundColor: 'white',
              opacity,
              mixBlendMode: 'overlay',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
