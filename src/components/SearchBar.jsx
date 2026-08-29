import { useEffect, useState } from "react";
import {
    searchDrug,
    searchDisease,
    getDiseaseDetails,
    getDrugLabelDetails,
} from "../services/api";
import DrugCard from "./DrugCard";
import DiseaseCard from "./DiseaseCard";

function SearchBar() {
    const [searchTerm, setSearchTerm] = useState("");
    const [drug, setDrug] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchType, setSearchType] = useState("drug");
    const [diseases, setDiseases] = useState([]);
    const [diseaseDetails, setDiseaseDetails] = useState(null);
    const [drugDetails, setDrugDetails] = useState(null);
    const [lastSearch, setLastSearch] = useState(() => {
        const saved = localStorage.getItem("lastSearch");
        return saved ? JSON.parse(saved) : null;
    });
    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");

        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });
    const [recentSearches, setRecentSearches] = useState(() => {
        const savedSearches = localStorage.getItem("recentSearches");

        return savedSearches ? JSON.parse(savedSearches) : [];
    });

    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    useEffect(() => {
        localStorage.setItem(
            "recentSearches",
            JSON.stringify(recentSearches)
        );
    }, [recentSearches]);
    useEffect(() => {
        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);
    function handleClear() {
        setSearchTerm("");
        setDrug(null);
        setDrugDetails(null);
        setDiseases([]);
        setDiseaseDetails(null);
        setMessage("");
        setSuggestions([]);
        setShowSuggestions(false);
    }
    function removeFavorite(itemToRemove) {
        setFavorites((prev) =>
            prev.filter(
                (item) =>
                    !(
                        item.id === itemToRemove.id &&
                        item.type === itemToRemove.type
                    )
            )
        );
    }

    function clearRecentSearches() {
        setRecentSearches([]);
        localStorage.removeItem("recentSearches");
    }
    function addFavorite(item) {
        setFavorites((prev) => {
            const alreadySaved = prev.some(
                (favorite) =>
                    favorite.id === item.id &&
                    favorite.type === item.type
            );

            if (alreadySaved) {
                return prev;
            }

            return [...prev, item];
        });

    }
    function addRecentSearch(search) {
        setRecentSearches((prev) => {
            const filtered = prev.filter(
                (item) =>
                    !(
                        item.term === search.term &&
                        item.type === search.type
                    )
            );

            return [search, ...filtered].slice(0, 5);
        });
    }
    async function handleInputChange(event) {
        const value = event.target.value;

        setSearchTerm(value);

        if (value.trim().length < 2) {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }

        if (searchType === "disease") {
            try {
                const results = await searchDisease(value);

                setSuggestions(results.slice(0, 5));
                setShowSuggestions(true);
            } catch (error) {
                console.error(error);
                setSuggestions([]);
                setShowSuggestions(false);
            }
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }
    async function handleDiseaseSelect(disease) {
        setDiseaseDetails(null);

        try {
            const details = await getDiseaseDetails(disease.icd10);
            setDiseaseDetails(details);
        } catch (error) {
            console.error(error);
            setMessage("Could not load disease details.");
        }
    }
    async function handleSearch() {
        if (loading) {
            return;
        }


        setLoading(true);
        setMessage("");
        setDrug(null);
        setDiseases([]);
        setDiseaseDetails(null);
        setDrugDetails(null);
        setSuggestions([]);
        setShowSuggestions(false);

        if (!searchTerm.trim()) {
            setMessage("Please enter a drug or disease name.");
            setLoading(false);
            return;
        }
        const cleanedSearch = searchTerm.trim();
        const currentSearch = {
            term: cleanedSearch,
            type: searchType,
        };




        try {
            if (searchType === "drug") {
                const data = await searchDrug(cleanedSearch);

                if (!data) {
                    setMessage("No drug found. Try another search.");
                } else {
                    setDrug(data);
                    addRecentSearch(currentSearch);
                    setLastSearch(currentSearch);
                    localStorage.setItem(
                        "lastSearch",
                        JSON.stringify(currentSearch)
                    );

                    const details = await getDrugLabelDetails(data.name);
                    setDrugDetails(details);
                }
            } else {
                const data = await searchDisease(cleanedSearch);
                if (data.length === 0) {
                    setMessage("No disease found. Try another search.");
                } else {
                    setDiseases(data);
                    addRecentSearch(currentSearch);
                    setLastSearch(currentSearch);
                    localStorage.setItem(
                        "lastSearch",
                        JSON.stringify(currentSearch)
                    );


                }
            }
        } catch (error) {
            setMessage("Something went wrong. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    return (
        <section className="search-section">

            {/* HERO */}
            <div className="hero-content">
                <div className="hero-eyebrow">
                    Trusted Medical Information
                </div>

                <h1>
                    Search drugs and diseases
                    <span> with confidence.</span>
                </h1>

                <p className="hero-description">
                    Explore drug terminology, official label information,
                    disease details, and trusted medical resources from
                    reliable healthcare sources.
                </p>
            </div>


            {/* SEARCH PANEL */}
            <div className="search-panel">

                {/* DRUG / DISEASE TOGGLE */}
                <div className="search-type-toggle">

                    <button
                        type="button"
                        className={`search-type-button ${searchType === "drug" ? "active" : ""
                            }`}
                        onClick={() => {
                            setSearchType("drug");
                            setSearchTerm("");
                            setDrug(null);
                            setDiseases([]);
                            setMessage("");
                            setDiseaseDetails(null);
                            setDrugDetails(null);
                            setSuggestions([]);
                            setShowSuggestions(false);
                        }}
                    >
                        Drug
                    </button>

                    <button
                        type="button"
                        className={`search-type-button ${searchType === "disease" ? "active" : ""
                            }`}
                        onClick={() => {
                            setSearchType("disease");
                            setSearchTerm("");
                            setDrug(null);
                            setDiseases([]);
                            setMessage("");
                            setDiseaseDetails(null);
                            setDrugDetails(null);
                            setSuggestions([]);
                            setShowSuggestions(false);
                        }}
                    >
                        Disease
                    </button>

                </div>


                {/* SEARCH CONTROLS */}
                <div className="search-controls">

                    <div className="search-input-wrapper">

                        <input
                            className="search-input"
                            type="text"
                            placeholder={
                                searchType === "drug"
                                    ? "Search for a drug, e.g. paracetamol"
                                    : "Search for a disease, e.g. diabetes"
                            }
                            value={searchTerm}
                            onChange={handleInputChange}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    handleSearch();
                                }
                            }}
                        />

                        {/* AUTOCOMPLETE */}
                        {showSuggestions && suggestions.length > 0 && (
                            <ul className="suggestions-list">
                                {suggestions.map((suggestion) => (
                                    <li
                                        className="suggestion-item"
                                        key={suggestion.id}
                                    >
                                        <button
                                            className="suggestion-button"
                                            type="button"
                                            onClick={() => {
                                                setSearchTerm(suggestion.name);
                                                setSuggestions([]);
                                                setShowSuggestions(false);
                                            }}
                                        >
                                            {suggestion.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}

                    </div>


                    <button
                        className="search-button"
                        type="button"
                        onClick={handleSearch}
                        disabled={loading}
                    >
                        {loading ? "Searching..." : "Search"}
                    </button>

                    <button
                        className="clear-button"
                        type="button"
                        onClick={handleClear}
                    >
                        Clear
                    </button>

                </div>

            </div>

            {lastSearch && (
                <div className="last-search">
                    <p>
                        Last search: <strong>{lastSearch.term}</strong> ({lastSearch.type})
                    </p>

                    <button
                        className="restore-button"
                        type="button"
                        onClick={() => {
                            setSearchType(lastSearch.type);
                            setSearchTerm(lastSearch.term);
                            setSuggestions([]);
                            setShowSuggestions(false);
                        }}
                    >
                        Restore Last Search
                    </button>
                </div>
            )}
            {(recentSearches.length > 0 || favorites.length > 0) && (
                <div className="utility-grid">

                    {recentSearches.length > 0 && (
                        <div className="utility-card">
                            <div className="utility-card-header">
                                <h3>Recent Searches</h3>

                                <button
                                    className="clear-history-button"
                                    type="button"
                                    onClick={clearRecentSearches}
                                >
                                    Clear History
                                </button>
                            </div>

                            <ul className="utility-list">
                                {recentSearches.map((item) => (
                                    <li key={`${item.type}-${item.term}`}>
                                        <button
                                            className="recent-search-button"
                                            type="button"
                                            onClick={() => {
                                                setSearchType(item.type);
                                                setSearchTerm(item.term);
                                                setDrug(null);
                                                setDrugDetails(null);
                                                setDiseases([]);
                                                setDiseaseDetails(null);
                                                setMessage("");
                                                setSuggestions([]);
                                                setShowSuggestions(false);
                                            }}
                                        >
                                            <span>{item.term}</span>

                                            <span className="item-type-badge">
                                                {item.type}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {favorites.length > 0 && (
                        <div className="utility-card">
                            <div className="utility-card-header">
                                <h3>Saved Items</h3>
                            </div>

                            <ul className="utility-list">
                                {favorites.map((item) => (
                                    <li
                                        className="saved-item"
                                        key={`${item.type}-${item.id}`}
                                    >
                                        <div className="saved-item-info">
                                            <p className="saved-item-name">
                                                {item.name}
                                            </p>

                                            <span className="item-type-badge">
                                                {item.type}
                                            </span>
                                        </div>

                                        <button
                                            className="remove-button"
                                            type="button"
                                            onClick={() => removeFavorite(item)}
                                        >
                                            Remove
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                </div>
            )}
            {message && (
                <p className="status-message">
                    {message}
                </p>
            )}

            {message === "Something went wrong. Please try again." && (
                <button
                    className="retry-button"
                    type="button"
                    onClick={handleSearch}
                    disabled={loading}
                >
                    Retry
                </button>
            )}
            {drug && (
                <DrugCard
                    drug={drug}
                    drugDetails={drugDetails}
                    addFavorite={addFavorite}
                />
            )}
            {diseases.length > 0 && (
                <DiseaseCard
                    diseases={diseases}
                    diseaseDetails={diseaseDetails}
                    addFavorite={addFavorite}
                    onDiseaseSelect={handleDiseaseSelect}
                />
            )}
        </section>
    );
}
export default SearchBar;