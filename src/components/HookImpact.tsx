import {
    AbsoluteFill,
    interpolate,
    useCurrentFrame,
} from 'remotion';

type Props = {
    text: string;
};

export const HookImpact = ({ text }: Props) => {
    const frame = useCurrentFrame();

    const scale = interpolate(
        frame,
        [0, 8, 16],
        [0.7, 1.2, 1]
    );

    const opacity = interpolate(
        frame,
        [0, 5],
        [0, 1]
    );

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor:
                    frame % 6 < 3 ? 'black' : '#111',
            }}
        >
            <div
                style={{
                    fontSize: 110,
                    fontWeight: 900,
                    color: 'white',
                    textAlign: 'center',
                    transform: `scale(${scale})`,
                    opacity,
                    letterSpacing: -3,
                    textShadow:
                        '0 0 30px rgba(255,255,255,0.8)',
                }}
            >
                {text}
            </div>
        </AbsoluteFill>
    );
};