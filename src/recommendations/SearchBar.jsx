const SearchBar = ({ searchTerm, handleSearchChange }) => {
    return (
        <div className="search-bar">
            <input id="country-search" type="search" placeholder="Search by Country" value={searchTerm} onChange={handleSearchChange}/>
        </div>
    );
};

export default SearchBar;