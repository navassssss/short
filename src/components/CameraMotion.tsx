import {
    interpolate,
    useCurrentFrame,
} from 'remotion';

type Props = {
    children: React.ReactNode;
};

export const CameraMotion = ({ children }: Props) => {
    const frame = useCurrentFrame();

    const scale = interpolate(frame, [0, 200], [1, 1.08]);

    const rotate = interpolate(frame, [0, 200], [-0.5, 0.5]);

    const translateX = interpolate(frame, [0, 200], [-20, 20]);

    return (
        <div
            style={{
                width: '100%',
                height: '100%',
                transform: `
          scale(${scale})
          rotate(${rotate}deg)
          translateX(${translateX}px)
        `,
            }}
        >
            {children}
        </div>
    );
};