import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const DynamicCaption = ({text}: {text: string}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 12], [0.8, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 240,
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: 900,
          color: 'white',
          textAlign: 'center',
          width: 900,
          lineHeight: 1.1,
          textTransform: 'uppercase',
          transform: `scale(${scale})`,
          textShadow: '0 0 25px rgba(0,0,0,0.9)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};