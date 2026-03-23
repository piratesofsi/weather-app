function SearchBar({ city, onChange, onFocus, onBlur, onKeyDown, onSearch, search, filtered, showDropdown, onSelect }) {
  return (
    <div className='flex flex-col gap-5'>
      <div className="relative w-full">
        <input
          type="text"
          value={city}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          placeholder="Enter city name"
          className="w-full bg-transparent border border-transparent focus:border-blue-400 text-white px-4 py-3 rounded-lg"
        />

        {showDropdown && filtered.length > 0 && (
          <div className="absolute w-full bg-gray-800/95 backdrop-blur mt-1 rounded-lg shadow-lg z-10 ">
            <p className="text-gray-400 text-sm px-2 py-1">Recent</p>
            {filtered.map((item, index) => (
              <div
                key={index}
                onMouseDown={() => onSelect(item)}
                className="px-4 py-2 hover:bg-blue-400 text-white cursor-pointer"
              >
                🕐 {item}
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onSearch}
        disabled={!search}
        className='text-white px-1 py-2 bg-blue-500 rounded disabled:opacity-50'
      >
        {search ? "Search" : "Searching..."}
      </button>
    </div>
  );
}

export default SearchBar;