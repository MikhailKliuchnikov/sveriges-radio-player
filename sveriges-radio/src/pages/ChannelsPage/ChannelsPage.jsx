import { useEffect, useState } from "react";
import { NavLink, Outlet, useMatch } from "react-router-dom";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import Pagination from "../../components/Pagination/Pagination";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

export default function ChannelsPage({ onPlayChannel, onSetChannelQueue }) {
  const [page, setPage] = useState(1);
  const { data, error, isLoading } = useApi(`/channels?page=${page}&size=20`);
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteChannelIds");
  const isDetailOpen = Boolean(useMatch("/channels/:channelId"));

  useEffect(() => {
    if (data) onSetChannelQueue(data.channels);
  }, [onSetChannelQueue, data]);

  return (
    <section className={isDetailOpen ? "split-layout detail-open" : "split-layout"}>
      <aside className="left-panel">
        <h2>Channels</h2>
        {error ? <p role="alert">Could not load the channels: {error}</p> : null}
        {!data && isLoading ? <p>Loading...</p> : null}
        <ul className="item-list" aria-busy={isLoading}>
          {data?.channels.map((channel) => (
            <li key={channel.id} className="item-row">
              <button
                aria-label={`Play ${channel.name}`}
                onClick={() => onPlayChannel(channel)}
                disabled={!channel.liveaudio?.url}
              >
                Play
              </button>
              <NavLink to={`/channels/${channel.id}`}>{channel.name}</NavLink>
              <FavoriteButton
                name={channel.name}
                isFavorite={favoriteIds.includes(channel.id)}
                onToggle={() => toggleFavorite(channel.id)}
              />
            </li>
          ))}
        </ul>
        <Pagination
          page={page}
          hasNext={Boolean(data?.pagination?.nextpage)}
          isLoading={isLoading}
          onChange={setPage}
        />
      </aside>
      <section className="detail-panel">
        <Outlet />
      </section>
    </section>
  );
}
