function SearchFilter({ setSearch, setPriorityFilter }) {
  return (
    <div className="search-filter">
      <input
        placeholder="Search task..."
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setPriorityFilter(e.target.value)}>
        <option>All</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
    </div>
  );
}

export default SearchFilter;