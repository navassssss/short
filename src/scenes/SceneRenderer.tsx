import {AbsoluteFill} from 'remotion';

import {CinematicBackground} from '../components/CinematicBackground';
import {DynamicCaption} from '../components/DynamicCaption';
import {CameraMotion} from '../components/CameraMotion';
import {HookImpact} from '../components/HookImpact';

type Props = {
  scene: any;
};

export const SceneRenderer = ({scene}: Props) => {
  if (scene.type === 'hook') {
    return <HookImpact text={scene.text} />;
  }

  return (
    <AbsoluteFill>
      <CameraMotion>
        <CinematicBackground src={scene.background} />
      </CameraMotion>

      <DynamicCaption text={scene.text} />
    </AbsoluteFill>
  );
};
