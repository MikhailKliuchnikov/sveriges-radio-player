import { Link, useParams } from "react-router-dom";
import DetailHero from "../../components/DetailHero/DetailHero";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

export default function ProgramPageId() {
  const { programId } = useParams();
  const { data, error, isLoading } = useApi(`/programs/${programId}`);
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteProgramIds");
  const program = data?.program;

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p role="alert">Could not load the program: {error}</p>;
  if (!program) return <p>Program not found.</p>;

  return (
    <article>
      <DetailHero
        image={program.programimage}
        title={program.name}
        subtitle={program.channel?.name}
      >
        <FavoriteButton
          name={program.name}
          isFavorite={favoriteIds.includes(program.id)}
          onToggle={() => toggleFavorite(program.id)}
        />
      </DetailHero>
      <div className="detail-body">
        <section>
          <h2>About</h2>
          {program.description ? <p>{program.description}</p> : null}
          {program.broadcastinfo ? <p className="muted">{program.broadcastinfo}</p> : null}
        </section>
        <section>
          <h2>Links</h2>
          <ul className="link-list">
            {/* The API uses channel id 0 for programs without a channel page. */}
            {program.channel?.id ? (
              <li>
                Channel: <Link to={`/channels/${program.channel.id}`}>{program.channel.name}</Link>
              </li>
            ) : null}
            {program.programurl ? (
              <li>
                <a href={program.programurl} target="_blank" rel="noreferrer">
                  Visit the program&apos;s website
                </a>
              </li>
            ) : null}
            {program.email ? (
              <li>
                <a href={`mailto:${program.email}`}>{program.email}</a>
              </li>
            ) : null}
          </ul>
        </section>
      </div>
    </article>
  );
}
