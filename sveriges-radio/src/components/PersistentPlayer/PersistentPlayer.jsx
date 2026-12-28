import { useEffect, useRef, useState } from "react";

export default function PersistentPlayer({
  currentStream,
  isPlaying,
  onPlayingChange,
  onNext,
  onPrevious,
  canNext,
  canPrevious,
  volume,
  onVolumeChange,
}) {
  const audioRef = useRef(null);
  const [failedUrl, setFailedUrl] = useState(null);
  const url = currentStream?.url;

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!url) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        // Switching channel cancels the previous play(), which is not a failure.
        if (error.name !== "AbortError") onPlayingChange(false);
      });
    } else {
      audio.pause();
    }
  }, [url, isPlaying, onPlayingChange]);

  return (
    <section className="persistent-player" aria-label="Player">
      <div className="player-controls">
        <button onClick={onPrevious} disabled={!canPrevious}>
          Previous
        </button>
        <button
          className="play-btn"
          onClick={() => {
            setFailedUrl(null);
            onPlayingChange(!isPlaying);
          }}
          disabled={!url}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={onNext} disabled={!canNext}>
          Next
        </button>
      </div>
      <p className="player-status" aria-live="polite">
        {currentStream ? currentStream.name : "Choose a channel to start listening"}
        {url && failedUrl === url ? " could not be played" : null}
      </p>
      <label className="player-volume">
        Volume
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
        />
      </label>
      <audio
        ref={audioRef}
        src={url}
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onError={() => {
          setFailedUrl(url);
          onPlayingChange(false);
        }}
      />
    </section>
  );
}
