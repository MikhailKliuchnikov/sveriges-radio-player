import { Link } from "react-router-dom";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

// Only ids are saved, so each favourite looks up its own current name.
function FavoriteRow({ type, id, onRemove }) {
  const { data, isLoading } = useApi(`/${type}s/${id}`);
  const name = isLoading ? "Loading..." : (data?.[type]?.name ?? `Unavailable ${type}`);

  return (
    <li className="item-row">
      <Link to={`/${type}s/${id}`}>{name}</Link>
      <FavoriteButton name={name} isFavorite onToggle={onRemove} />
    </li>
  );
}

function FavoriteList({ title, type, storageKey }) {
  const [ids, toggleFavorite] = useFavorites(storageKey);

  return (
    <section className="detail-panel">
      <h2>{title}</h2>
      {ids.length === 0 ? (
        <p>No favorites yet. Press ☆ next to a {type} to add it.</p>
      ) : (
        <ul className="item-list">
          {ids.map((id) => (
            <FavoriteRow key={id} type={type} id={id} onRemove={() => toggleFavorite(id)} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default function FavoritesPage() {
  return (
    <>
      <h1>Favorites</h1>
      <div className="favorites-layout">
        <FavoriteList title="Channels" type="channel" storageKey="favoriteChannelIds" />
        <FavoriteList title="Programs" type="program" storageKey="favoriteProgramIds" />
      </div>
    </>
  );
}
