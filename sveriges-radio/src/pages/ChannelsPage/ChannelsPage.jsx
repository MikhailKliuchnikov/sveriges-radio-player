import { useEffect, useState } from "react";
import Tile from "../../components/Tile/Tile";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

// The API's own channel types, in the order they are shown.
const GROUPS = [
  { type: "Rikskanal", title: "National" },
  { type: "Lokal kanal", title: "Local" },
  { type: "Minoritet och språk", title: "Minority languages" },
  { type: "Fler kanaler", title: "More channels" },
  { type: "Extrakanaler", title: "Extra broadcasts" },
];

function groupChannels(channels) {
  const known = GROUPS.map((group) => group.type);
  const others = channels.filter((channel) => !known.includes(channel.channeltype));

  return [
    ...GROUPS.map((group) => ({
      title: group.title,
      channels: channels.filter((channel) => channel.channeltype === group.type),
    })),
    { title: "Other", channels: others },
  ].filter((group) => group.channels.length > 0);
}

export default function ChannelsPage({ onAir, onPlayChannel, onSetChannelQueue }) {
  const [search, setSearch] = useState("");
  const { data, error, isLoading } = useApi("/channels?pagination=false");
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteChannelIds");

  useEffect(() => {
    if (data) onSetChannelQueue(data.channels);
  }, [onSetChannelQueue, data]);

  const query = search.trim().toLowerCase();
  const matches = (data?.channels ?? []).filter((channel) =>
    `${channel.name} ${onAir[channel.id] ?? ""}`.toLowerCase().includes(query),
  );

  return (
    <>
      <div className="page-head">
        <h1>On air now</h1>
        <input
          type="search"
          aria-label="Search channels"
          placeholder="Search channels or shows"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      {error ? <p role="alert">Could not load the channels: {error}</p> : null}
      {isLoading ? <p>Loading...</p> : null}
      {data && matches.length === 0 ? <p>No channel matches “{search}”.</p> : null}
      {groupChannels(matches).map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <ul className={group.title === "National" ? "tile-grid large" : "tile-grid"}>
            {group.channels.map((channel) => (
              <Tile
                key={channel.id}
                to={`/channels/${channel.id}`}
                image={channel.image}
                name={channel.name}
                subtitle={onAir[channel.id]}
                onPlay={channel.liveaudio?.url ? () => onPlayChannel(channel) : undefined}
                isFavorite={favoriteIds.includes(channel.id)}
                onToggleFavorite={() => toggleFavorite(channel.id)}
              />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
