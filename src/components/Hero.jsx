import { useRef, useState } from "react";

export default function Hero({ show }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  function toggle() {
    const video = player.current;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }
  return (
    <section className="hero">
      <video
        ref={player}
        src="/preview.webm"
        poster={show.poster}
        muted
        loop
        playsInline
        autoPlay={
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        }
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="copy">
        <strong>FEATURED SERIES</strong>
        <h1>{show.title}</h1>
        <div className="meta">
          <b>★ {show.rating}</b> · {show.year} · {show.genre} · 1 Season
        </div>
        <p>
          Stranded in a dying solar system, a lone astronaut picks up a distress
          call from Earth. It’s his own voice.
        </p>
        <button onClick={toggle}>
          {playing ? "Ⅱ   Pause preview" : "▶   Play preview"}
        </button>
      </div>
    </section>
  );
}
