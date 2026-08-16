import { useState } from "react";
import { searchDrug } from "../services/api";
function SearchBar() {
    const [searchTerm, setSearchTerm] = useState("");
    const [drug, setDrug] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    async function handleSearch() {
        setLoading(true);
        setMessage("");
        setDrug(null);
        if (!searchTerm.trim()) {
            setMessage("please enter a drug or disease name.")
            setLoading(false);
            return;

        }
        try {

            const data = await searchDrug(searchTerm);

            if (!data) {
                setMessage("No drug found. Try another search.");
            } else {
                setDrug(data);
            }
        } catch (error) {
            setMessage("something went wrong. Please try again.");
            console.error(error);
        } finally {

            setLoading(false);
        }
    }
    return (
        <section>
            <h1>Find a Drug or Disease</h1>
            <input
                type="text"
                placeholder="Search here..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}

            />
            <button onClick={handleSearch}>Search</button>

            {loading && <p>Searching...</p>}
            {message && <p>{message}</p>}
            {drug && (
                <div>
                    <h2>{drug.name}</h2>
                    <p>RxCUI: {drug.rxcui}</p>
                    <p>Language: {drug.language}</p>
                    <p>Type: {drug.tty}</p>
                </div>
            )}
        </section>
    );
}
export default SearchBar;