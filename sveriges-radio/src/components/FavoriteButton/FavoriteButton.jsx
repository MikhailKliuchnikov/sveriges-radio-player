import Icon from "../Icon/Icon";

export default function FavoriteButton({ name, isFavorite, onToggle }) {
  return (
    <button
      className={isFavorite ? "favorite-btn active" : "favorite-btn"}
      aria-label={`Favorite ${name}`}
      aria-pressed={isFavorite}
      onClick={onToggle}
    >
      <Icon name="star" />
    </button>
  );
}
