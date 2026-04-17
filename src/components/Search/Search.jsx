import "./Search.scss"

const Search = (props) => {
    const { label, searchQuery, setSearchQuery } = props;

    return (
        <div className="field">
            <label className="field__label" htmlFor="input-search">
                {label}
            </label>
            <input
                className={`field__input`}
                id="input-search"
                placeholder=""
                autoComplete="off"
                type="search"
                value={searchQuery}
                onInput={(event) => {
                    setSearchQuery(event.target.value);
                }}
            />
        </div>
    );
}

export default Search;