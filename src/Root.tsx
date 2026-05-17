import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';
import { Short } from './Short';
import { Stories } from './Stories';
import { STORIES_TOTAL } from './timing';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UsinaMain"
        component={Main}
        durationInFrames={2340}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="UsinaShort"
        component={Short}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UsinaStories"
        component={Stories}
        durationInFrames={STORIES_TOTAL}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
