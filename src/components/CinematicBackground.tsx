import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';

export const CinematicBackground = ({src}: {src: string}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 300], [1, 1.12], {
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(frame, [0, 300], [0, -40]);

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        backgroundColor: 'black',
      }}
    >
      <Img
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateY(${translateY}px)`,
          filter: 'brightness(0.6) contrast(1.15) saturate(1.2)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle, transparent 40%, rgba(0,0,0,0.75) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};