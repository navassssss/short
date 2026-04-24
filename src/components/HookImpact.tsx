import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const HookImpact = ({text}: {text: string}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 6, 12], [0.7, 1.15, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          fontSize: 110,
          fontWeight: 900,
          color: 'white',
          textAlign: 'center',
          transform: `scale(${scale})`,
          textShadow: '0 0 40px rgba(255,255,255,0.5)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};