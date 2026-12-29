import { Link } from "react-router-dom";
import Tile from "../../components/Tile/Tile";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

// Only ids are saved, so each favorite looks up its own current name and cover.
function FavoriteTile({ type, id, onAir, onPlayChannel, onRemove }) {
  const { data, isLoading } = useApi(`/${type}s/${id}`);
  const item = data?.[type];
  const name = isLoading ? "Loading..." : (item?.name ?? `Unavailable ${type}`);

  return (
    <Tile
      to={`/${type}s/${id}`}
      image={item?.image ?? item?.programimage}
      name={name}
      subtitle={type === "channel" ? onAir[id] : item?.channel?.name}
      onPlay={item?.liveaudio?.url ? () => onPlayChannel(item) : undefined}
      isFavorite
      onToggleFavorite={onRemove}
    />
  );
}

export default function FavoritesPage({ onAir, onPlayChannel }) {
  const [channelIds, toggleChannel] = useFavorites("favoriteChannelIds");
  const [programIds, toggleProgram] = useFavorites("favoriteProgramIds");

  return (
    <>
      <div className="page-head">
        <h1>Favorites</h1>
      </div>
      {channelIds.length + programIds.length === 0 ? (
        <p>
          Nothing here yet. Press the star on a <Link to="/">channel</Link> or a{" "}
          <Link to="/programs">program</Link> to save it.
        </p>
      ) : null}
      {channelIds.length > 0 ? (
        <section>
          <h2>Channels</h2>
          <ul className="tile-grid">
            {channelIds.map((id) => (
              <FavoriteTile
                key={id}
                type="channel"
                id={id}
                onAir={onAir}
                onPlayChannel={onPlayChannel}
                onRemove={() => toggleChannel(id)}
              />
            ))}
          </ul>
        </section>
      ) : null}
      {programIds.length > 0 ? (
        <section>
          <h2>Programs</h2>
          <ul className="tile-grid">
            {programIds.map((id) => (
              <FavoriteTile key={id} type="program" id={id} onRemove={() => toggleProgram(id)} />
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
