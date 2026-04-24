import {AbsoluteFill} from 'remotion';
import {CameraRig} from './CameraRig';
import {LayeredBackground} from './LayeredBackground';
import {ParticleOverlay} from './ParticleOverlay';
import {CinematicLighting} from './CinematicLighting';
import {ActiveWordCaptions} from './ActiveWordCaptions';
import {ImpactEffects} from './ImpactEffects';

export const PerfectScene = ({
  src,
  text,
  hits = [0, 60],
}: {
  src: string;
  text: string;
  hits?: number[];
}) => {
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <CameraRig>
        <LayeredBackground src={src} />
        <ParticleOverlay />
        <CinematicLighting />
        <ActiveWordCaptions text={text} />
        <ImpactEffects hits={hits} />
      </CameraRig>
    </AbsoluteFill>
  );
};
