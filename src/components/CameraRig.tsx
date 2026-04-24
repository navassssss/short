import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const CameraRig = ({children}: {children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Breathing Motion (Fake Perlin)
  const breatheX = Math.sin(frame / 15) * 3 + Math.cos(frame / 23) * 2;
  const breatheY = Math.cos(frame / 12) * 2 + Math.sin(frame / 19) * 1;
  const breatheRotate = Math.sin(frame / 20) * 0.3;

  // Drift
  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.05]);
  
  // Punch Zoom at frame 15
  const punchScale = spring({
    fps,
    frame: Math.max(0, frame - 15),
    config: { damping: 14, mass: 0.5, stiffness: 150 },
  });
  
  const scale = driftScale + interpolate(punchScale, [0, 1], [0, 0.15]);

  // Micro-shake at frame 45 (stutter hit)
  let shakeX = breatheX;
  let shakeY = breatheY;
  if (frame >= 45 && frame <= 48) {
    shakeX += (Math.random() - 0.5) * 40;
    shakeY += (Math.random() - 0.5) * 40;
  }

  // Flash reveal at frame 6
  const opacity = interpolate(frame, [0, 5, 6], [0, 0, 1]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale}) translateX(${shakeX}px) translateY(${shakeY}px) rotate(${breatheRotate}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
