import {
    AbsoluteFill,
    Img,
    interpolate,
    useCurrentFrame,
} from 'remotion';

type Props = {
    src: string;
};

export const CinematicBackground = ({ src }: Props) => {
    const frame = useCurrentFrame();

    const scale = interpolate(frame, [0, 300], [1, 1.15]);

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
                    filter: 'blur(1px) brightness(0.7)',
                }}
            />

            {/* Vignette */}
            <AbsoluteFill
                style={{
                    background:
                        'radial-gradient(circle, transparent 40%, rgba(0,0,0,0.75) 100%)',
                }}
            />

            {/* Grain */}
            <AbsoluteFill
                style={{
                    opacity: 0.05,
                    backgroundImage:
                        'url(https://grainy-gradients.vercel.app/noise.svg)',
                    mixBlendMode: 'overlay',
                }}
            />
        </AbsoluteFill>
    );
};