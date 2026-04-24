import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const CinematicLighting = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Moving light sweep
  const gradientY = interpolate(frame, [0, durationInFrames], [100, -20]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, transparent 40%, rgba(0,0,0,0.85) 100%)',
        }}
      />
      
      {/* Light sweep */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to top, rgba(255,255,255,0.05) ${gradientY}%, transparent ${gradientY + 30}%)`,
          mixBlendMode: 'overlay',
        }}
      />
    </AbsoluteFill>
  );
};
