import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

export default function PersistentPlayer({
  currentStream,
  onAirTitle,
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

  const hasFailed = Boolean(url) && failedUrl === url;

  return (
    <section
      className="persistent-player"
      aria-label="Player"
      style={currentStream?.image ? { "--cover": `url("${currentStream.image}")` } : undefined}
    >
      <div className="player-now">
        {currentStream?.image ? <img src={currentStream.image} alt="" /> : null}
        <div aria-live="polite">
          <p className="player-status">
            {currentStream ? (
              <Link to={`/channels/${currentStream.id}`}>{currentStream.name}</Link>
            ) : (
              "Choose a channel to start listening"
            )}
          </p>
          {hasFailed ? (
            <p className="player-show">This channel could not be played</p>
          ) : onAirTitle ? (
            <p className="player-show">{onAirTitle}</p>
          ) : null}
        </div>
      </div>
      <div className="player-controls">
        <button aria-label="Previous channel" onClick={onPrevious} disabled={!canPrevious}>
          <Icon name="previous" />
        </button>
        <button
          className="round-btn play-btn"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={() => {
            setFailedUrl(null);
            onPlayingChange(!isPlaying);
          }}
          disabled={!url}
        >
          <Icon name={isPlaying ? "pause" : "play"} />
        </button>
        <button aria-label="Next channel" onClick={onNext} disabled={!canNext}>
          <Icon name="next" />
        </button>
      </div>
      <label className="player-volume">
        <Icon name="volume" />
        <input
          type="range"
          aria-label="Volume"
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
