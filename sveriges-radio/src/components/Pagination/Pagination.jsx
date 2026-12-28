export default function Pagination({ page, hasNext, isLoading, onChange }) {
  return (
    <div className="pagination">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1 || isLoading}>
        Previous
      </button>
      <span>Page {page}</span>
      <button onClick={() => onChange(page + 1)} disabled={!hasNext || isLoading}>
        Next
      </button>
    </div>
  );
}
