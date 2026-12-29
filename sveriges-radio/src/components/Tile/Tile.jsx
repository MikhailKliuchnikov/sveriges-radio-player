import { Link } from "react-router-dom";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import Icon from "../Icon/Icon";

// A cover with a name under it. `onPlay` is left out for things that cannot be played.
export default function Tile({ to, image, name, subtitle, onPlay, isFavorite, onToggleFavorite }) {
  return (
    <li className="tile">
      <div className="tile-cover">
        {image ? <img src={image} alt="" loading="lazy" /> : null}
        {onPlay ? (
          <button className="round-btn tile-play" aria-label={`Play ${name}`} onClick={onPlay}>
            <Icon name="play" />
          </button>
        ) : null}
      </div>
      <div className="tile-text">
        <div>
          <Link to={to}>{name}</Link>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <FavoriteButton name={name} isFavorite={isFavorite} onToggle={onToggleFavorite} />
      </div>
    </li>
  );
}
