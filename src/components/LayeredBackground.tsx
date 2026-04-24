import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const LayeredBackground = ({src}: {src: string}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Parallax
  const fgScale = interpolate(frame, [0, durationInFrames], [1, 1.15]); 
  const fgTranslateY = interpolate(frame, [0, durationInFrames], [0, -15]);

  // Focal Drop on text slam (frame 30)
  const focalDrop = spring({
    fps,
    frame: Math.max(0, frame - 30),
    config: { damping: 20, stiffness: 100 }
  });
  
  const bgBrightness = interpolate(focalDrop, [0, 1], [0.3, 0.1]);
  const fgBrightness = interpolate(focalDrop, [0, 1], [0.9, 0.35]);

  return (
    <AbsoluteFill style={{backgroundColor: '#050505'}}>
      {/* Background Extreme Blur */}
      <AbsoluteFill>
        <Img
          src={src}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.15)',
            filter: `blur(40px) brightness(${bgBrightness})`,
          }}
        />
      </AbsoluteFill>

      {/* Midground Sharp Subject */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{
          width: '70%',
          height: '50%',
          borderRadius: 40,
          overflow: 'hidden',
          boxShadow: '0 0 100px rgba(0,0,0,0.8)',
          transform: `scale(${fgScale}) translateY(${fgTranslateY}px)`,
        }}>
          <Img
            src={src}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: `brightness(${fgBrightness}) contrast(1.2)`,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
