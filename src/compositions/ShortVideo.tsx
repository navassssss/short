import {AbsoluteFill, Sequence} from 'remotion';

import {sampleScript} from '../data/sampleScript';
import {SceneRenderer} from '../scenes/SceneRenderer';

export const ShortVideo = () => {
  let startFrame = 0;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {sampleScript.map((scene, index) => {
        const currentStart = startFrame;

        startFrame += scene.duration;

        return (
          <Sequence
            key={index}
            from={currentStart}
            durationInFrames={scene.duration}
          >
            <SceneRenderer scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
