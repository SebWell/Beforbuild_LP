"use client";

import { useState, type JSX } from "react";
import { Icon } from "@/components/icons";

// Vidéo teaser en click-to-load : l'affiche (poster) s'affiche au chargement,
// le MP4 (6,3 Mo) n'est téléchargé qu'au clic sur play. Préserve le LCP / CWV.
export function TeaserVideo({
  src,
  poster,
  captionsSrc,
  captionsLang,
  captionsLabel,
}: {
  src: string;
  poster: string;
  captionsSrc?: string;
  captionsLang?: string;
  captionsLabel?: string;
}): JSX.Element {
  const [playing, setPlaying] = useState(false);

  if (!playing) {
    return (
      <div className="teaser-video teaser-video-container">
        <button
          type="button"
          className="teaser-video-play"
          aria-label="Lire la vidéo"
          onClick={() => setPlaying(true)}
        >
          <img className="teaser-video-poster" src={poster} alt="" loading="eager" />
          <span className="teaser-video-play-btn">
            <Icon name="play" size={26} />
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="teaser-video teaser-video-container">
      <video
        className="teaser-video-inner"
        controls
        autoPlay
        playsInline
        onEnded={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        {captionsSrc ? (
          <track kind="captions" src={captionsSrc} srcLang={captionsLang} label={captionsLabel} />
        ) : null}
      </video>
    </div>
  );
}
