import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const ParticleOverlay = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const driftX = interpolate(frame, [0, durationInFrames], [0, 50]);
  const driftY = interpolate(frame, [0, durationInFrames], [0, -30]);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 70%)',
        mixBlendMode: 'screen',
        transform: `translateX(${driftX}px) translateY(${driftY}px) scale(1.2)`,
        pointerEvents: 'none',
      }}
    />
  );
};
