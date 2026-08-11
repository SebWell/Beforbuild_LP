import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadFont } from "@remotion/google-fonts/Inter";
import { SCENE_DURATIONS, MODULES_TOTAL } from "./lib/constants";
import { LogoRevealScene } from "./scenes/LogoRevealScene";
import { HookScene } from "./scenes/HookScene";
import { ModulesScene } from "./scenes/ModulesScene";
import { IAMCPScene } from "./scenes/IAMCPScene";
import { CTAScene } from "./scenes/CTAScene";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "900"],
  subsets: ["latin"],
});

const T = 15;

export const BeForBuildTeaser: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <TransitionSeries>
        {/* Scene 1: Logo (mute) */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.logo}>
          <LogoRevealScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Hook */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <HookScene />
          <Audio src={staticFile("voiceover/hook.mp3")} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: 5 modules (2 slides each) */}
        <TransitionSeries.Sequence durationInFrames={MODULES_TOTAL}>
          <ModulesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: IA & MCP */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.ia}>
          <IAMCPScene />
          <Audio src={staticFile("voiceover/ia.mp3")} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: CTA */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <CTAScene />
          <Audio src={staticFile("voiceover/cta.mp3")} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
