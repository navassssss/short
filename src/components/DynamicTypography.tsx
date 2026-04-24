import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const DynamicTypography = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const startFrame = 30;
  
  const slamProgress = spring({
    fps,
    frame: Math.max(0, frame - startFrame),
    config: {
      damping: 12,
      mass: 0.8,
      stiffness: 200,
    },
  });

  const scale = interpolate(slamProgress, [0, 1], [3, 1]);
  const opacity = interpolate(frame - startFrame, [0, 3], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 350,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: frame >= startFrame ? opacity : 0,
          transform: `scale(${scale})`,
          textShadow: '0 20px 50px rgba(0,0,0,0.9)',
        }}
      >
        <div style={{fontSize: 110, fontWeight: 900, color: '#fff', lineHeight: 1}}>
          THIS AI
        </div>
        <div style={{fontSize: 60, fontWeight: 500, color: '#FFE600', fontStyle: 'italic', marginTop: -10}}>
          just changed
        </div>
        <div style={{fontSize: 110, fontWeight: 900, color: '#fff', lineHeight: 1, marginTop: 5}}>
          PROGRAMMING
        </div>
        <div style={{fontSize: 60, fontWeight: 500, color: '#aaa', marginTop: -5}}>
          forever.
        </div>
      </div>
    </AbsoluteFill>
  );
};
