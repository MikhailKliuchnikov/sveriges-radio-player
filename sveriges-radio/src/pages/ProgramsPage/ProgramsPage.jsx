import { useState } from "react";
import { NavLink, Outlet, useMatch } from "react-router-dom";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import Pagination from "../../components/Pagination/Pagination";
import useApi from "../../hooks/useApi";
import useFavorites from "../../hooks/useFavorites";

export default function ProgramsPage() {
  const [page, setPage] = useState(1);
  const { data, error, isLoading } = useApi(`/programs/index?page=${page}&size=20`);
  const [favoriteIds, toggleFavorite] = useFavorites("favoriteProgramIds");
  const isDetailOpen = Boolean(useMatch("/programs/:programId"));

  return (
    <section className={isDetailOpen ? "split-layout detail-open" : "split-layout"}>
      <aside className="left-panel">
        <h2>Programs</h2>
        {error ? <p role="alert">Could not load the programs: {error}</p> : null}
        {!data && isLoading ? <p>Loading...</p> : null}
        <ul className="item-list" aria-busy={isLoading}>
          {data?.programs.map((program) => (
            <li key={program.id} className="item-row">
              <NavLink to={`/programs/${program.id}`}>{program.name}</NavLink>
              <FavoriteButton
                name={program.name}
                isFavorite={favoriteIds.includes(program.id)}
                onToggle={() => toggleFavorite(program.id)}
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
