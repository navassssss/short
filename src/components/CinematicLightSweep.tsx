import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const CinematicLightSweep = () => {
  const frame = useCurrentFrame();
  const startFrame = 60;

  // Sweep from left to right
  const sweepX = interpolate(frame - startFrame, [0, 20], [-100, 200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [0, startFrame, startFrame+1], [0, 0, 1]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {/* Light sweep */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(105deg, transparent ${sweepX - 20}%, rgba(255,255,255,0.08) ${sweepX}%, transparent ${sweepX + 20}%)`,
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};
