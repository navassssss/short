import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const ActiveWordCaptions = ({text}: {text: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Split text into words to simulate active word
  const words = text.split(' ');
  const wordDuration = 10; // Frames per word approximation

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 400,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 16,
          width: '80%',
        }}
      >
        {words.map((word, i) => {
          const wordStartFrame = i * wordDuration;
          
          // Only show words that have appeared
          const opacity = frame >= wordStartFrame ? 1 : 0;
          
          // Spring bounce effect when word appears
          const scale = spring({
            fps,
            frame: frame - wordStartFrame,
            config: {
              damping: 12,
              mass: 0.5,
              stiffness: 150,
            },
          });

          // Highlight logic
          const isActive = frame >= wordStartFrame && frame < wordStartFrame + wordDuration;

          return (
            <span
              key={i}
              style={{
                fontSize: 80,
                fontWeight: 900,
                fontFamily: 'Helvetica',
                opacity,
                transform: `scale(${scale})`,
                color: isActive ? '#FFE600' : 'white',
                textShadow: isActive 
                  ? '0 0 30px rgba(255, 230, 0, 0.8), 0 0 10px rgba(255,255,255,0.5)' 
                  : '0 0 20px rgba(0,0,0,0.9)',
                transition: 'color 0.1s ease-out, text-shadow 0.1s ease-out',
                display: 'inline-block',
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
