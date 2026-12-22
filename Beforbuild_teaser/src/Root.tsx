import { Composition } from "remotion";
import { BeForBuildTeaser } from "./Composition";
import { FontFilm, FONT_FILM_DURATION } from "./FontFilm";
import { LinkedInBanner, LinkedInBannerEn } from "./scenes/LinkedInBanner";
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
      <Composition
        id="FontFilm"
        component={FontFilm}
        durationInFrames={FONT_FILM_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="LinkedInBanner"
        component={LinkedInBanner}
        durationInFrames={1}
        fps={FPS}
        width={1584}
        height={396}
      />
      <Composition
        id="LinkedInBannerEn"
        component={LinkedInBannerEn}
        durationInFrames={1}
        fps={FPS}
        width={1584}
        height={396}
      />
    </>
  );
};
