import { useSearchParams } from "react-router-dom";
import Pagination from "../../components/Pagination/Pagination";
import Tile from "../../components/Tile/Tile";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

export default function ProgramsPage() {
  // The page number lives in the address, so the back button returns to the same page.
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const { data, error, isLoading } = useApi(`/programs/index?page=${page}&size=24`);
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteProgramIds");

  const changePage = (nextPage) => {
    setSearchParams({ page: nextPage });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="page-head">
        <h1>Programs</h1>
      </div>
      {error ? <p role="alert">Could not load the programs: {error}</p> : null}
      {!data && isLoading ? <p>Loading...</p> : null}
      <ul className="tile-grid" aria-busy={isLoading}>
        {data?.programs.map((program) => (
          <Tile
            key={program.id}
            to={`/programs/${program.id}`}
            image={program.programimage}
            name={program.name}
            subtitle={program.channel?.name}
            isFavorite={favoriteIds.includes(program.id)}
            onToggleFavorite={() => toggleFavorite(program.id)}
          />
        ))}
      </ul>
      <Pagination
        page={page}
        hasNext={Boolean(data?.pagination?.nextpage)}
        isLoading={isLoading}
        onChange={changePage}
      />
    </>
  );
}
