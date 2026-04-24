import {AbsoluteFill} from 'remotion';
import {CameraRig} from './CameraRig';
import {LayeredBackground} from './LayeredBackground';
import {ParticleOverlay} from './ParticleOverlay';
import {ForegroundAtmosphere} from './ForegroundAtmosphere';
import {CinematicLightSweep} from './CinematicLightSweep';
import {DynamicTypography} from './DynamicTypography';

export const HookScene = ({src}: {src: string}) => {
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <CameraRig>
        <LayeredBackground src={src} />
        <ParticleOverlay />
        <ForegroundAtmosphere />
        <DynamicTypography />
        <CinematicLightSweep />
      </CameraRig>
    </AbsoluteFill>
  );
};
