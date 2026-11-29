import React from 'react';
import { MotionConfig } from 'motion/react';
import { AudioProvider } from '@/context/AudioContext';
import { LightboxProvider } from '@/context/LightboxContext';
import { DiscographyShelf } from '@/components/DiscographyShelf';
import { MemoryLaneBand } from '@/components/MemoryLaneBand';
import { LightboxModal } from '@/components/LightboxModal';
import { MEMORY_LANES } from '@/data/lanes';
import { IntroSection } from '@/sections/IntroSection';
import { Era1NewJeans } from '@/sections/eras/Era1NewJeans/Era1NewJeans';
import { Era2DittoOmg } from '@/sections/eras/Era2DittoOmg/Era2DittoOmg';
import { Era3GetUp } from '@/sections/eras/Era3GetUp/Era3GetUp';
import { Era4HowSweet } from '@/sections/eras/Era4HowSweet/Era4HowSweet';
import { Era5Supernatural } from '@/sections/eras/Era5Supernatural/Era5Supernatural';
import { EraPauseSection } from '@/sections/EraPauseSection';
import { Summer2026Section } from '@/sections/Summer2026Section';
import { ArchiveSection } from '@/sections/ArchiveSection';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <LightboxProvider>
          <DiscographyShelf />
          <main>
            <IntroSection />

            <MemoryLaneBand lane={MEMORY_LANES[0]} />
            <Era1NewJeans />

            <MemoryLaneBand lane={MEMORY_LANES[1]} />
            <Era2DittoOmg />

            <MemoryLaneBand lane={MEMORY_LANES[2]} />
            <Era3GetUp />

            <MemoryLaneBand lane={MEMORY_LANES[3]} />
            <Era4HowSweet />

            <MemoryLaneBand lane={MEMORY_LANES[4]} />
            <Era5Supernatural />

            <MemoryLaneBand lane={MEMORY_LANES[5]} />
            <EraPauseSection />

            <Summer2026Section />
            <ArchiveSection />
          </main>
          <LightboxModal />
        </LightboxProvider>
      </AudioProvider>
    </MotionConfig>
  );
};

export default App;
