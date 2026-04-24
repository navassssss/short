import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';

type Props = {
    text: string;
};

export const DynamicCaption = ({ text }: Props) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const words = text.split(' ');

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 220,
            }}
        >
            <div
                style={{
                    maxWidth: 900,
                    textAlign: 'center',
                    fontSize: 72,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: 'white',
                    textTransform: 'uppercase',
                }}
            >
                {words.map((word, i) => {
                    const delay = i * 6;

                    const scale = spring({
                        fps,
                        frame: frame - delay,
                        config: {
                            damping: 10,
                        },
                    });

                    const opacity = interpolate(
                        frame,
                        [delay, delay + 5],
                        [0, 1],
                        {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp',
                        }
                    );

                    return (
                        <span
                            key={i}
                            style={{
                                display: 'inline-block',
                                marginRight: 18,
                                opacity,
                                transform: `scale(${scale})`,
                                textShadow:
                                    '0 0 12px rgba(255,255,255,0.7)',
                            }}
                        >
                            {word}
                        </span>
                    );
                })}
            </div>
        </AbsoluteFill>
    );
};