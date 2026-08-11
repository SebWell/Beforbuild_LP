import { Composition } from "remotion";
import { BeForBuildTeaser } from "./Composition";
import { FPS } from "./lib/constants";

// Logo(60) + Hook(268) + Modules(1471) + IA(249) + CTA(175) − 4×15 transitions
const TOTAL_DURATION = 2163; // ~72.1s

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BeForBuildTeaser"
        component={BeForBuildTeaser}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
