import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const ForegroundAtmosphere = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Fast moving blobs for foreground depth
  const speed = 150;
  const x1 = interpolate(frame, [0, durationInFrames], [0, speed]);
  const y1 = interpolate(frame, [0, durationInFrames], [0, -speed * 0.5]);
  
  const x2 = interpolate(frame, [0, durationInFrames], [0, -speed * 1.2]);
  const y2 = interpolate(frame, [0, durationInFrames], [0, -speed]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', filter: 'blur(20px)'}}>
      {/* Light Blob 1 */}
      <div style={{
        position: 'absolute',
        top: '20%', left: '10%',
        width: 300, height: 300,
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.03)',
        transform: `translate(${x1}px, ${y1}px)`,
      }} />
      
      {/* Light Blob 2 */}
      <div style={{
        position: 'absolute',
        top: '70%', left: '80%',
        width: 400, height: 400,
        borderRadius: '50%',
        backgroundColor: 'rgba(255,230,0,0.02)',
        transform: `translate(${x2}px, ${y2}px)`,
      }} />
    </AbsoluteFill>
  );
};
