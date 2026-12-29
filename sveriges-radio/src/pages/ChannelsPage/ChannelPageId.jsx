import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import DetailHero from "../../components/DetailHero/DetailHero";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import Icon from "../../components/Icon/Icon";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

// The API writes times as "/Date(1700000000000)/".
function parseSrDate(value) {
  return Number(value?.match(/\d+/)?.[0] ?? 0);
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString("sv-SE", {
    timeZone: "Europe/Stockholm",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Schedule({ channelId }) {
  const [now] = useState(() => Date.now());
  const { data, error, isLoading } = useApi(
    `/scheduledepisodes?channelid=${channelId}&pagination=false`,
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p role="alert">Could not load the schedule: {error}</p>;

  const upcoming = (data?.schedule ?? [])
    .map((episode) => ({
      ...episode,
      start: parseSrDate(episode.starttimeutc),
      end: parseSrDate(episode.endtimeutc),
    }))
    // The API also returns zero-minute placeholders, and not always in time order.
    .filter((episode) => episode.end > now && episode.end > episode.start)
    .sort((a, b) => a.start - b.start)
    .slice(0, 10);

  if (upcoming.length === 0) return <p>Nothing more is scheduled today.</p>;

  return (
    <ul className="schedule">
      {upcoming.map((episode) => (
        <li
          key={`${episode.start}-${episode.title}`}
          className={episode.start <= now ? "current" : undefined}
        >
          <span className="schedule-time">
            {formatTime(episode.start)}–{formatTime(episode.end)}
          </span>
          <span>
            {episode.program?.id ? (
              <Link to={`/programs/${episode.program.id}`}>{episode.title}</Link>
            ) : (
              episode.title
            )}
            {episode.start <= now ? <strong className="on-air">On air</strong> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ChannelPageId({ onAir, onPlayChannel }) {
  const { channelId } = useParams();
  const { data, error, isLoading } = useApi(`/channels/${channelId}`);
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteChannelIds");
  const channel = data?.channel;

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p role="alert">Could not load the channel: {error}</p>;
  if (!channel) return <p>Channel not found.</p>;

  return (
    <article>
      <DetailHero image={channel.image} title={channel.name} subtitle={onAir[channel.id]}>
        {channel.liveaudio?.url ? (
          <button className="primary-btn" onClick={() => onPlayChannel(channel)}>
            <Icon name="play" />
            Listen live
          </button>
        ) : null}
        <FavoriteButton
          name={channel.name}
          isFavorite={favoriteIds.includes(channel.id)}
          onToggle={() => toggleFavorite(channel.id)}
        />
      </DetailHero>
      <div className="detail-body">
        <section>
          <h2>Now and next</h2>
          <Schedule key={channelId} channelId={channelId} />
        </section>
        <section>
          <h2>About</h2>
          {channel.tagline ? <p>{channel.tagline}</p> : null}
          {channel.siteurl ? (
            <p>
              <a href={channel.siteurl} target="_blank" rel="noreferrer">
                Visit the channel&apos;s website
              </a>
            </p>
          ) : null}
        </section>
      </div>
    </article>
  );
}
