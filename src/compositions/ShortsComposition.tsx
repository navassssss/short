import {AbsoluteFill, Audio, staticFile, Sequence} from 'remotion';
import {HookScene} from '../components/HookScene';

export const ShortsComposition = () => {
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {/* Visual Scene */}
      <HookScene src={staticFile('assets/images/scene1.jpg')} />

      {/* Audio Timeline (Placeholders for Cinematic Rhythm) */}
      {/* Drop your real SFX into public/audio/ and uncomment */}
      {/* 
      <Sequence from={0}>
        <Audio src={staticFile('audio/bass-hit.mp3')} volume={0.8} />
      </Sequence>
      <Sequence from={15}>
        <Audio src={staticFile('audio/whoosh.mp3')} volume={0.6} />
      </Sequence>
      <Sequence from={30}>
        <Audio src={staticFile('audio/impact.mp3')} volume={1} />
      </Sequence>
      <Sequence from={45}>
        <Audio src={staticFile('audio/glitch.mp3')} volume={0.4} />
      </Sequence>
      */}

      {/* Main Narration */}
      <Sequence from={10}>
        <Audio src={staticFile('audio/narration.mp3')} volume={0.9} />
      </Sequence>
    </AbsoluteFill>
  );
};
