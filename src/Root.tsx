import {Composition, staticFile} from 'remotion';
import {ShortsComposition} from './compositions/ShortsComposition';

export const RemotionRoot = () => {
  return (
    <>
      <style>
        {`
          @font-face {
            font-family: 'Helvetica';
            src: url('${staticFile('fonts/Helvetica-Bold.ttf')}') format('truetype');
            font-weight: bold;
            font-style: normal;
          }
          body {
            font-family: 'Helvetica', sans-serif;
          }
        `}
      </style>
      <Composition
        id="CinematicShort"
        component={ShortsComposition}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
