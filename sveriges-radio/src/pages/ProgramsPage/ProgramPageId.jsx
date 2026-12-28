import { Link, useParams } from "react-router-dom";
import useApi from "../../hooks/useApi";

export default function ProgramPageId() {
  const { programId } = useParams();
  const { data, error, isLoading } = useApi(`/programs/${programId}`);
  const program = data?.program;

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p role="alert">Could not load the program: {error}</p>;
  if (!program) return <p>Program not found.</p>;

  const image = program.programimagewide || program.programimage;

  return (
    <article>
      <Link className="back-link" to="/programs">← All programs</Link>
      {image ? <img className="program-image" src={image} alt="" /> : null}
      <h1>{program.name}</h1>
      {program.description ? <p>{program.description}</p> : null}
      {program.broadcastinfo ? <p className="muted">{program.broadcastinfo}</p> : null}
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
    </article>
  );
}
